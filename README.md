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
- URL: https://ttu.apps.ocp4.shebi.eu
- TLS: certificado wildcard Let’s Encrypt del router (`*.apps.ocp4.shebi.eu`)
- Imagen: build Docker desde este repo (`ubi9/httpd-24`)

`ttu.shebi.eu` queda fuera del wildcard. Para usarlo hace falta un certificado Let’s Encrypt propio de ese hostname (DNS challenge en Hetzner) y engancharlo a la Route.

## Volver a publicar

```bash
git push
oc start-build through-the-unknown -n ttu --follow
```
