# Un año guardado en una carta

Carta digital interactiva para despedir el 31 de diciembre de 2026 y recibir 2027.

## Estructura y edición

- `index.html`: experiencia publicada (contenido, estilos e interacciones).
- `src/`: espacio de trabajo React/TypeScript y componentes preparados para la evolución del proyecto.
- `vite.config.ts`: configuración de base para un posible build Vite.
- `.github/workflows/deploy.yml`: despliegue automático de GitHub Pages.
- Recursos gráficos y multimedia: archivos de imagen, SVG y video en la raíz del repositorio.

El texto principal está dentro de `index.html`. Edita allí los capítulos, títulos, el placeholder `[Nombre de quien recibe]` y `[Tu firma]`.

## Recursos multimedia que usa la página publicada

- `recuerdo-collage.webp`
- `navidad-sambil.webp`
- `manos-entrelazadas.webp`
- `poster-recuerdo.webp`
- `video-recuerdo.mp4`

Mantén esos nombres o cambia las rutas correspondientes en `index.html`. Las imágenes se cargan de forma diferida, y el video utiliza poster, controles nativos, `playsinline` y `preload="none"`.

## Publicación

El workflow prepara una carpeta estática `_site` y publica con GitHub Pages en cada push a `main`. También admite ejecución manual desde la pestaña **Actions**.

1. Abre **Settings → Pages**.
2. Selecciona **GitHub Actions** como fuente si aún no está seleccionada.
3. Revisa la última ejecución de **Publish New Year Letter** en **Actions**.

Dirección esperada: https://metatonneoxd.github.io/carta-para-ti/

La página no tiene fecha de expiración automática: seguirá disponible mientras el repositorio y GitHub Pages permanezcan habilitados.

## Accesibilidad y rendimiento

- Diseño responsive con prioridad móvil.
- Animaciones de entrada mediante `IntersectionObserver`.
- Respeta `prefers-reduced-motion`.
- Galería ampliable con controles de teclado.
- Video responsive con controles nativos.
- Sin cuenta regresiva ni contenido sorpresa oculto.

## Nota sobre el álbum

La versión desplegada enlaza las tres fotografías y el video que ya estaban en el repositorio público. Las diez fotografías del archivo de trabajo están conservadas en el paquete ZIP local; todavía no se transfirieron al repositorio.
