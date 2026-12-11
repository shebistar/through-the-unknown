# Static band site. Red Hat httpd listens on 8080 and runs as non-root,
# which is what OpenShift expects from Apache.
FROM registry.access.redhat.com/ubi9/httpd-24:latest

COPY index.html styles.css script.js i18n.js impressum.html datenschutz.html \
     robots.txt sitemap.xml google455ecaba5bbbd86d.html \
     favicon.ico favicon-16x16.png favicon-32x32.png favicon-48x48.png apple-touch-icon.png \
     /var/www/html/
COPY assets/ /var/www/html/assets/

EXPOSE 8080
