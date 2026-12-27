# Un año guardado en una carta

Carta digital interactiva para despedir el 31 de diciembre de 2026 y recibir 2027.

## Archivos principales

- `index.html`: contenido, estilos responsive y lógica de interacción.
- `.github/workflows/deploy.yml`: despliegue automático en GitHub Pages.
- Recursos visuales y multimedia en la raíz del repositorio.

## Editar el contenido

Modifica `index.html` para cambiar los textos, capítulos, placeholders `[Nombre de quien recibe]` y `[Tu firma]`, títulos o elementos visuales.

## Multimedia utilizada en la versión publicada

- `recuerdo-collage.webp`
- `navidad-sambil.webp`
- `manos-entrelazadas.webp`
- `poster-recuerdo.webp`
- `video-recuerdo.mp4`

Mantén los nombres o cambia las rutas en `index.html`. Las imágenes se cargan de forma diferida y el video usa póster, controles nativos, `playsinline` y `preload="none"`.

## Publicación

El workflow prepara una carpeta estática `_site` y publica con GitHub Pages en cada push a `main`. También admite ejecución manual desde **Actions**.

Dirección esperada: https://metatonneoxd.github.io/carta-para-ti/

La página no tiene fecha de expiración automática: seguirá disponible mientras el repositorio y GitHub Pages permanezcan habilitados.

## Accesibilidad y rendimiento

- Diseño responsive con prioridad móvil.
- Revelado progresivo mediante `IntersectionObserver`.
- Respeta `prefers-reduced-motion`.
- Galería ampliable con controles de teclado.
- Video responsive con controles nativos.
- Sin cuenta regresiva ni elementos ocultos.
 
## Nota sobre el álbum

La página publicada utiliza las tres fotografías y el video que ya estaban en el repositorio. Las diez fotografías del paquete de trabajo local están conservadas en el ZIP compartido en esta conversación; aún no se transfirieron al repositorio.
