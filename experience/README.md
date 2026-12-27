# Experiencia de Fin de Año — directorio independiente

Este directorio contiene una web estática autónoma. No necesita Node, npm, React, Vite, paquetes externos ni módulos ES para mostrar el contenido. Todo el relato está presente directamente en `index.html`; `script.js` solo mejora la experiencia con revelados al hacer scroll, progreso y partículas suaves.

## Archivos principales

- `index.html`: apertura del 31 de diciembre, cinco escenas narrativas, galería, video y cierre.
- `styles-01.css` a `styles-04.css`: sistema visual cinematográfico, CSS Grid, tipografía, responsive y animaciones.
- `script.js`: mejoras opcionales de movimiento. La página sigue mostrando todo el contenido si JavaScript está bloqueado.
- `favicon.svg`: icono geométrico propio.
- Recursos de fotos, póster y video: los copia el workflow desde los medios ya presentes en la raíz del repositorio.

## Editar

Modifica los párrafos y títulos directamente en `index.html`. Para cambiar las tres fotografías visibles, reemplaza los archivos `recuerdo-collage.webp`, `navidad-sambil.webp` y `manos-entrelazadas.webp` en la raíz del repositorio. El video usa `video-recuerdo.mp4` y su póster `poster-recuerdo.webp`.

Las fotografías no se abren ni tienen enlaces; solo muestran una inclinación y ampliación sutil al pasar el cursor. En móviles, las escenas aparecen progresivamente al hacer scroll.

## Ejecutar localmente

Abre `index.html` en un navegador. No requiere servidor ni compilación.

## GitHub Pages

El workflow `.github/workflows/deploy.yml` publica la carpeta `experience/` como sitio estático. No instala paquetes npm ni compila React/Vite. El contenido HTML ya está presente antes de que JavaScript se ejecute.

URL: https://metatonneoxd.github.io/carta-para-ti/
