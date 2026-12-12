# Boda Trini y Luciano — web

## Abrir
Sirve la carpeta con un servidor local (no funciona con doble clic por `file://`):

```
npx serve .
# o
python3 -m http.server
```

Luego abre `http://localhost:3000` (o `:8000`).

## Contenido
- `index.html` — la página completa (plantilla + lógica: idioma, textos, interacciones).
- `support.js` — runtime que renderiza la página (React incluido).
- `assets/` — fotos e ilustraciones.
- `_ds/.../styles.css` — sistema de diseño Organic: colores, tipografías (Caprasimo + Figtree vía Google Fonts), espaciados, radios.
- `docs/` — guía logística original usada como fuente de contenido.

## Confirmaciones, canciones y mensajes en Google Sheets

**Hoja con las respuestas:** https://docs.google.com/spreadsheets/d/1_Dc6kYtb1FgMRe4eqbUog2SvRQe86twmhMnP90DGpYY/edit
(script vinculado: proyecto de Apps Script "Confirmaciones Matrimonio", en Extensiones → Apps Script de esa hoja).
Cada confirmación, canción pedida y mensaje se añade como fila a una hoja de Google (`sheetUrl`); eso es lo que decide si el envío salió bien. Además se intenta mandar un correo por FormSubmit, que solo llega después de activar la dirección con el enlace del primer correo "Activate form": las confirmaciones en la primera pestaña, las canciones en **Canciones** y los mensajes en **Mensajes** (estas dos se crean solas con el primer envío).

1. Crea una hoja en https://sheets.new.
2. Extensiones → Apps Script: borra lo que haya, pega `google-sheet-rsvp.gs` y guarda.
3. Implementar → Nueva implementación → Aplicación web. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier usuario**. Autoriza los permisos.
4. Copia la URL que termina en `/exec` y ponla como `default` de `sheetUrl` en `data-props` y en `this.props.sheetUrl || ''` dentro de `index.html`.

Si cambias el script, usa Implementar → Gestionar implementaciones → editar → Nueva versión, para que la URL no cambie.

## Publicar
Sube la carpeta tal cual a cualquier hosting estático (Netlify, Vercel, GitHub Pages, Cloudflare Pages).
