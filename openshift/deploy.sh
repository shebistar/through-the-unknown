#!/usr/bin/env bash
# Recreate the Through The Unknown site on a fresh OpenShift cluster.
#
# Usage:
#   ./openshift/deploy.sh
#   ./openshift/deploy.sh --server https://api.ocp4.shebi.eu:6443 --username kubeadmin
#   ./openshift/deploy.sh --server ... --username kubeadmin --password '...'
#   OCP_SERVER=... OCP_USERNAME=kubeadmin OCP_PASSWORD=... ./openshift/deploy.sh
#
# Prerequisites outside the cluster (not automated):
#   - DNS A records for throughtheunknown.de and www.throughtheunknown.de
#     pointing at the OpenShift ingress / router public IP
#   - oc CLI installed and able to reach the API

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MANIFESTS_DIR="${SCRIPT_DIR}/manifests"

NAMESPACE="${NAMESPACE:-ttu}"
APP_NAME="${APP_NAME:-through-the-unknown}"
GIT_REPO="${GIT_REPO:-https://github.com/shebistar/through-the-unknown.git}"
CUSTOM_HOSTS=("throughtheunknown.de" "www.throughtheunknown.de")
CERT_MANAGER_VERSION="${CERT_MANAGER_VERSION:-v1.17.2}"
LE_EMAIL="${LE_EMAIL:-throughtheunknownband@gmail.com}"

OCP_SERVER="${OCP_SERVER:-}"
OCP_USERNAME="${OCP_USERNAME:-kubeadmin}"
OCP_PASSWORD="${OCP_PASSWORD:-}"
SKIP_LOGIN=0
SKIP_DNS_PATCH=0
SKIP_CERT_MANAGER=0

log()  { printf '\n==> %s\n' "$*"; }
ok()   { printf '    ✓ %s\n' "$*"; }
warn() { printf '    ! %s\n' "$*" >&2; }
die()  { printf 'ERROR: %s\n' "$*" >&2; exit 1; }

need_cmd() {
  command -v "$1" >/dev/null 2>&1 || die "Missing required command: $1"
}

usage() {
  cat <<EOF
Recreate Through The Unknown on OpenShift (app + cert-manager + LE TLS).

Options:
  --server URL          OpenShift API URL (e.g. https://api.ocp4.shebi.eu:6443)
  --username USER       Login user (default: kubeadmin)
  --password PASS       Login password (prompted if omitted)
  --skip-login          Use the current oc context (no login)
  --skip-cert-manager   Do not install/reinstall cert-manager
  --skip-dns-patch      Do not patch OpenShift DNS to forward throughtheunknown.de
  --namespace NAME      Project/namespace (default: ttu)
  -h, --help            Show this help

Env vars: OCP_SERVER, OCP_USERNAME, OCP_PASSWORD, NAMESPACE, CERT_MANAGER_VERSION, LE_EMAIL
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --server) OCP_SERVER="$2"; shift 2 ;;
    --username) OCP_USERNAME="$2"; shift 2 ;;
    --password) OCP_PASSWORD="$2"; shift 2 ;;
    --skip-login) SKIP_LOGIN=1; shift ;;
    --skip-cert-manager) SKIP_CERT_MANAGER=1; shift ;;
    --skip-dns-patch) SKIP_DNS_PATCH=1; shift ;;
    --namespace) NAMESPACE="$2"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) die "Unknown argument: $1 (try --help)" ;;
  esac
done

need_cmd oc
need_cmd curl
need_cmd sed

login_cluster() {
  if [[ "$SKIP_LOGIN" -eq 1 ]]; then
    oc whoami >/dev/null 2>&1 || die "Not logged in and --skip-login was set"
    ok "Using existing context as $(oc whoami)"
    return
  fi

  if [[ -z "$OCP_SERVER" ]]; then
    read -r -p "OpenShift API URL (e.g. https://api.ocp4.shebi.eu:6443): " OCP_SERVER
  fi
  [[ -n "$OCP_SERVER" ]] || die "API URL is required"

  if [[ -z "$OCP_USERNAME" ]]; then
    read -r -p "Username [kubeadmin]: " OCP_USERNAME
    OCP_USERNAME="${OCP_USERNAME:-kubeadmin}"
  fi

  if [[ -z "$OCP_PASSWORD" ]]; then
    read -r -s -p "Password for ${OCP_USERNAME}: " OCP_PASSWORD
    echo
  fi
  [[ -n "$OCP_PASSWORD" ]] || die "Password is required"

  log "Logging in to ${OCP_SERVER} as ${OCP_USERNAME}"
  oc login "$OCP_SERVER" -u "$OCP_USERNAME" -p "$OCP_PASSWORD" --insecure-skip-tls-verify=false
  ok "Logged in as $(oc whoami)"
}

ensure_project() {
  log "Ensuring project/namespace ${NAMESPACE}"
  if oc get project "$NAMESPACE" >/dev/null 2>&1; then
    oc project "$NAMESPACE" >/dev/null
    ok "Project ${NAMESPACE} already exists"
  else
    oc new-project "$NAMESPACE" --display-name="Through The Unknown" >/dev/null
    ok "Created project ${NAMESPACE}"
  fi
}

install_cert_manager() {
  if [[ "$SKIP_CERT_MANAGER" -eq 1 ]]; then
    warn "Skipping cert-manager install"
    return
  fi

  log "Installing cert-manager ${CERT_MANAGER_VERSION}"
  local url="https://github.com/cert-manager/cert-manager/releases/download/${CERT_MANAGER_VERSION}/cert-manager.yaml"
  oc apply -f "$url"
  oc -n cert-manager wait --for=condition=Available deployment --all --timeout=300s
  ok "cert-manager is Available"
}

patch_cluster_dns() {
  if [[ "$SKIP_DNS_PATCH" -eq 1 ]]; then
    warn "Skipping OpenShift DNS forward patch"
    return
  fi

  log "Patching OpenShift DNS to forward throughtheunknown.de to public resolvers"
  # Needed so HTTP-01 challenges for www can resolve from inside the cluster
  # when CoreDNS would otherwise NXDOMAIN the zone.
  oc patch dns.operator.openshift.io default --type=merge -p '{
    "spec": {
      "servers": [
        {
          "name": "throughtheunknown-forward",
          "zones": ["throughtheunknown.de"],
          "forwardPlugin": {
            "policy": "Sequential",
            "upstreams": ["8.8.8.8", "1.1.1.1"]
          }
        }
      ]
    }
  }'
  ok "DNS operator patched (CoreDNS will reload shortly)"
}

apply_app_manifests() {
  local apps_domain route_tmp
  apps_domain="$(oc get ingresscontroller default -n openshift-ingress-operator -o jsonpath='{.status.domain}' 2>/dev/null || true)"
  if [[ -z "$apps_domain" ]]; then
    apps_domain="$(oc get ingresscontroller default -n openshift-ingress-operator -o jsonpath='{.spec.domain}' 2>/dev/null || true)"
  fi
  [[ -n "$apps_domain" ]] || die "Could not detect cluster apps domain from IngressController"

  log "Applying app manifests (apps domain: ${apps_domain})"
  oc apply -f "${MANIFESTS_DIR}/10-imagestreams.yaml"
  oc apply -f "${MANIFESTS_DIR}/20-buildconfig.yaml"
  oc apply -f "${MANIFESTS_DIR}/30-deployment.yaml"
  oc apply -f "${MANIFESTS_DIR}/40-service.yaml"

  route_tmp="$(mktemp)"
  sed "s/__APPS_DOMAIN__/${apps_domain}/g" "${MANIFESTS_DIR}/50-route.yaml" > "$route_tmp"
  oc apply -f "$route_tmp"
  rm -f "$route_tmp"
  ok "App resources applied (route host: ttu.${apps_domain})"
}

apply_tls_manifests() {
  log "Applying Let's Encrypt ClusterIssuer + custom-domain Ingress"
  # Keep LE email overridable without editing the YAML every time
  local issuer_tmp
  issuer_tmp="$(mktemp)"
  sed "s/throughtheunknownband@gmail.com/${LE_EMAIL}/g" "${MANIFESTS_DIR}/60-clusterissuer.yaml" > "$issuer_tmp"
  oc apply -f "$issuer_tmp"
  rm -f "$issuer_tmp"
  oc apply -f "${MANIFESTS_DIR}/70-ingress-custom.yaml"
  ok "TLS manifests applied"
}

import_base_image() {
  log "Importing base ImageStream httpd-24"
  oc import-image httpd-24:latest -n "$NAMESPACE" --confirm >/dev/null || true
  ok "httpd-24 import triggered"
}

start_build_and_wait() {
  log "Starting Docker build from ${GIT_REPO}"
  # Avoid stacking ConfigChange auto-builds; kick one explicit build and follow it.
  local build
  build="$(oc start-build "$APP_NAME" -n "$NAMESPACE" -o name)"
  ok "Started ${build}"
  oc logs -f "$build" -n "$NAMESPACE"
  oc wait --for=condition=Complete "$build" -n "$NAMESPACE" --timeout=600s \
    || die "Build did not complete successfully: ${build}"
  ok "Build completed"

  log "Waiting for Deployment rollout"
  # Image stream trigger may need a moment after the build pushes
  for _ in $(seq 1 30); do
    if oc get istag "${APP_NAME}:latest" -n "$NAMESPACE" >/dev/null 2>&1; then
      break
    fi
    sleep 2
  done
  oc rollout status "deployment/${APP_NAME}" -n "$NAMESPACE" --timeout=300s
  ok "Deployment is ready"
}

check_public_dns() {
  log "Checking public DNS for custom hosts"
  local router_ip host resolved missing=0
  router_ip="$(oc get svc router-default -n openshift-ingress -o jsonpath='{.status.loadBalancer.ingress[0].ip}' 2>/dev/null || true)"
  if [[ -z "$router_ip" ]]; then
    router_ip="$(oc get nodes -o jsonpath='{.items[0].status.addresses[?(@.type=="ExternalIP")].address}' 2>/dev/null || true)"
  fi

  if [[ -n "$router_ip" ]]; then
    ok "Router / ingress IP appears to be ${router_ip}"
  else
    warn "Could not auto-detect router IP; verify DNS manually"
  fi

  if ! command -v dig >/dev/null 2>&1; then
    warn "dig not found; skipping DNS lookups"
    return
  fi

  for host in "${CUSTOM_HOSTS[@]}"; do
    resolved="$(dig +short "$host" A @8.8.8.8 | head -n1 || true)"
    if [[ -z "$resolved" ]]; then
      warn "${host} does not resolve publicly yet"
      missing=1
    elif [[ -n "$router_ip" && "$resolved" != "$router_ip" ]]; then
      warn "${host} resolves to ${resolved}, expected ${router_ip}"
      missing=1
    else
      ok "${host} → ${resolved}"
    fi
  done

  if [[ "$missing" -eq 1 ]]; then
    warn "Fix Hetzner DNS A records before Let's Encrypt can finish (HTTP-01)."
  fi
}

wait_for_certificate() {
  log "Waiting for Certificate throughtheunknown-tls to become Ready"
  local ready=""
  for _ in $(seq 1 60); do
    ready="$(oc -n "$NAMESPACE" get certificate throughtheunknown-tls -o jsonpath='{.status.conditions[?(@.type=="Ready")].status}' 2>/dev/null || true)"
    if [[ "$ready" == "True" ]]; then
      ok "Certificate is Ready"
      return
    fi
    sleep 10
  done
  warn "Certificate not Ready yet. Check: oc -n ${NAMESPACE} get certificate,challenge,order"
  warn "Usually DNS not pointing at the router, or HTTP-01 still propagating."
}

print_summary() {
  local apps_host custom_ok
  apps_host="$(oc get route "$APP_NAME" -n "$NAMESPACE" -o jsonpath='{.spec.host}' 2>/dev/null || true)"
  custom_ok="$(oc -n "$NAMESPACE" get certificate throughtheunknown-tls -o jsonpath='{.status.conditions[?(@.type=="Ready")].status}' 2>/dev/null || true)"

  cat <<EOF

============================================================
Through The Unknown redeploy finished
============================================================
Project:     ${NAMESPACE}
Apps URL:    https://${apps_host}
Custom URL:  https://throughtheunknown.de
             https://www.throughtheunknown.de
TLS Ready:   ${custom_ok:-Unknown}

Useful commands:
  oc -n ${NAMESPACE} get pods,route,ingress,certificate
  oc -n ${NAMESPACE} start-build ${APP_NAME} --follow
  oc -n ${NAMESPACE} logs -f deploy/${APP_NAME}
============================================================
EOF
}

main() {
  login_cluster
  ensure_project
  install_cert_manager
  patch_cluster_dns
  apply_app_manifests
  import_base_image
  apply_tls_manifests
  start_build_and_wait
  check_public_dns
  wait_for_certificate
  print_summary
}

main "$@"
