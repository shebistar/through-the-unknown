# Through The Unknown

Sitio estático de la banda. HTML, CSS y JavaScript. Se sirve con Apache (`httpd`) en OpenShift.

## Editar

Los archivos de la página están en la raíz del repo:

- `index.html` — página principal
- `styles.css` — estilos
- `script.js` — menú, merch y formulario (abre el cliente de correo)
- `impressum.html` y `datenschutz.html` — páginas legales, todavía con huecos `[...]`

## Despliegue actual

- Proyecto OpenShift: `ttu`
- Apps URL: https://ttu.apps.ocp4.shebi.eu
- Custom domain: https://throughtheunknown.de (+ `www`)
- TLS custom: cert-manager + Let’s Encrypt (`letsencrypt-prod`, secret `throughtheunknown-tls`)
- Imagen: build Docker desde este repo (`ubi9/httpd-24`)

## Reinstalar tras un cluster nuevo

Con solo las credenciales de `kubeadmin` (o un usuario cluster-admin):

```bash
./openshift/deploy.sh \
  --server https://api.ocp4.shebi.eu:6443 \
  --username kubeadmin
```

El script recrea: proyecto `ttu`, ImageStreams, BuildConfig, Deployment, Service, Route apps, cert-manager, ClusterIssuer, Ingress custom + certificado LE, patch DNS interno para `throughtheunknown.de`, build y rollout.

**Antes:** en Hetzner DNS, los A records de `throughtheunknown.de` y `www` deben apuntar a la IP pública del router de OpenShift.

## SEO

On-page already covered in the site (`title`/`description`, Open Graph, JSON-LD `MusicGroup`, `robots.txt`, `sitemap.xml`, canonical).

After each deploy, do this once (or after a domain change):

1. [Google Search Console](https://search.google.com/search-console) → add property `https://throughtheunknown.de`
2. Verify ownership (DNS TXT at Hetzner, or HTML file upload)
3. Submit sitemap: `https://throughtheunknown.de/sitemap.xml`
4. Optional: same in [Bing Webmaster Tools](https://www.bing.com/webmasters)
5. Put the website URL in Spotify for Artists, Instagram bio, Linktree, YouTube About, Bandsintown

## Volver a publicar (cluster ya montado)

```bash
git push
oc start-build through-the-unknown -n ttu --follow
```
