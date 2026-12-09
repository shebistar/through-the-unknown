# Static band site. Red Hat httpd listens on 8080 and runs as non-root,
# which is what OpenShift expects from Apache.
FROM registry.access.redhat.com/ubi9/httpd-24:latest

COPY index.html styles.css script.js i18n.js impressum.html datenschutz.html /var/www/html/

EXPOSE 8080
