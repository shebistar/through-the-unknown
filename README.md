# Through The Unknown

Sitio estático de la banda. HTML, CSS y JavaScript. Se sirve con Apache (`httpd`) en OpenShift.

## Editar

Los archivos de la página están en la raíz del repo:

- `index.html` — página principal
- `styles.css` — estilos
- `script.js` — menú, merch y formulario (abre el cliente de correo)
- `impressum.html` y `datenschutz.html` — páginas legales, todavía con huecos `[...]`

## Publicar en OpenShift

Hace falta una sesión activa (`oc whoami`). En un proyecto vacío:

```bash
oc new-project through-the-unknown
oc new-app https://github.com/shebistar/through-the-unknown.git --name through-the-unknown
oc expose svc/through-the-unknown
oc get route through-the-unknown
```

`oc new-app` construye la imagen con el `Dockerfile` y crea el despliegue. La ruta impresa por `oc get route` es la URL pública.

Para volver a publicar después de un cambio: push a `main` y `oc start-build through-the-unknown`.
