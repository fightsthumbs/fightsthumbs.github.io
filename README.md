# Gaceta de palabras

Plantilla de sitio personal hecha con React y Vite. Estética de periódico antiguo en papel amarillento y tinta sepia, pensada para alguien que colecciona palabras. **Todo el texto vive en archivos `.md`**: no hace falta tocar código para publicar.

## Empezar

```bash
npm install
npm run dev       # servidor local en http://localhost:5173
npm run build     # genera la carpeta dist/ lista para publicar
npm run preview   # prueba la versión compilada
```

Necesitas Node.js 20 o superior.

## Dónde está cada cosa

```
content/
  site.md          Título, lema, autor, lugar y todos los textos de la interfaz
  about.md         Página «Acerca»
  lexicon.md       Léxico: todas tus palabras en un solo archivo
  entries/         Un archivo .md por escrito
public/
  img/             Imágenes (retrato, fotos para los textos)
src/styles.css     Colores, tipografías y todo el diseño
```

## Publicar un escrito nuevo

Crea un archivo en `content/entries/` con el nombre `AAAA-MM-DD-titulo-corto.md`. La fecha y la dirección web (`#/escritos/titulo-corto`) salen del nombre del archivo.

```md
---
title: Título del escrito
excerpt: Una frase que aparece bajo el título (opcional)
tags: [ensayo, café]
---

Primer párrafo. Se le pone la capitular automáticamente.

## Un subtítulo

Más texto con *cursivas*, **negritas**, [enlaces](https://example.com) y listas.

> Una cita se muestra centrada, entre dos filetes.

---

Una línea con tres guiones (---) dibuja una pausa decorativa.
```

Campos opcionales: `author` (autor distinto al del sitio), `date` (si no la pones en el nombre del archivo), `slug` (dirección web personalizada), `draft: true` (el escrito no se publica mientras esté en borrador).

Si no escribes `excerpt`, el sitio usa el principio del primer párrafo.

## Añadir una palabra al léxico

En `content/lexicon.md`, cada palabra es un encabezado `##`. La primera línea en cursiva es la nota de procedencia y el resto, la definición. El orden alfabético y las letras de sección se generan solos.

```md
## Sobremesa
*f., español*
Tiempo que se queda la conversación sobre la mesa después de comer.
```

Una palabra del léxico se muestra cada día en la portada, elegida según la fecha.

## Imágenes

Copia la imagen a `public/img/` y úsala con una ruta relativa, sin barra inicial:

```md
![Descripción de la imagen](img/mi-foto.jpg)
```

Las imágenes se muestran con un leve tono sepia para que combinen con el papel.

## Cambiar el aspecto

Todo el diseño está en `src/styles.css`. Las variables del bloque `:root` controlan:

- `--paper`, `--ink`, `--muted`, `--accent`: colores. Cada una tiene un valor para el modo claro y otro para el oscuro (`light-dark(claro, oscuro)`).
- `--ring`: la marca de taza de café detrás de la palabra del día. Ponla en `transparent` para quitarla.
- `--display` y `--text`: tipografías de títulos y de texto corrido.
- `--measure`: ancho de la columna de lectura.

Las fuentes (IM Fell Double Pica y Libre Caslon Text) se instalan con `@fontsource`, así que no dependen de Google Fonts. Para cambiarlas, instala otra familia (`npm install @fontsource/nombre`), importa sus archivos CSS en `src/main.jsx` y actualiza las variables.

## Idioma

Los textos de la interfaz están en `content/site.md`, y `lang` define el idioma de las fechas. Para traducir el sitio, edita esas líneas. Las direcciones internas (`#/escritos`, `#/lexico`, `#/acerca`) son fijas; si quieres cambiarlas, hazlo en `src/App.jsx` y `src/components/Masthead.jsx`.

## Publicar en internet

`npm run build` crea la carpeta `dist/`, que es un sitio estático. Puedes subirla tal cual a Netlify, Vercel, GitHub Pages, Cloudflare Pages o cualquier alojamiento. El sitio usa rutas con `#`, así que no necesita ninguna configuración especial del servidor.

## Modo oscuro

El sitio sigue la preferencia del sistema. En el pie hay un enlace para cambiar de tema manualmente; la elección se guarda en el navegador.
