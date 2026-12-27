# Experiencia de Fin de Año — directorio independiente

Esta carpeta contiene un sitio estático autónomo. No requiere Node, npm, React, Vite, módulos ES ni paquetes externos para mostrar su contenido. El HTML contiene todas las escenas y el texto; JavaScript es progresivo y añade únicamente revelados, progreso y partículas.

## Archivos

- `index.html`: apertura del 31 de diciembre, cinco escenas narrativas, galería, video y cierre.
- `styles-01.css` a `styles-04.css`: diseño cinematográfico, CSS Grid, paleta editorial y adaptación móvil.
- `script.js`: animaciones opcionales. La página sigue visible si JavaScript está bloqueado.
- `favicon.svg`: icono geométrico de la experiencia.
- `assets/`: en la versión publicada, las fotografías, el póster y el video se copian desde los archivos de medios del repositorio.

## Editar el contenido y medios

Edita los párrafos directamente en `index.html`. Sustituye los tres archivos de foto `recuerdo-collage.webp`, `navidad-sambil.webp` y `manos-entrelazadas.webp`, el póster `poster-recuerdo.webp` o el video `video-recuerdo.mp4` conservando sus nombres, o actualiza sus rutas.

## Ejecutar localmente

Abre `index.html` directamente en un navegador. No hay compilación ni instalación.

## Publicación

El workflow de GitHub Actions copia esta carpeta y sus recursos a un sitio estático y lo publica mediante GitHub Pages. Cada push a `main` vuelve a desplegarlo.

URL: https://metatonneoxd.github.io/carta-para-ti/

El contenido principal no depende de JavaScript, por lo que un error en una animación no deja la página en blanco.
