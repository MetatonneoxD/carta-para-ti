# Midnight to Morning — Una noche para recordar

Experiencia cinematográfica e interactiva para despedir 2026 y recibir 2027. La composición se construye como una secuencia de escenas y recuerdos, no como una carta tradicional.

## Stack
- Vite + React + TypeScript.
- GSAP + ScrollTrigger para desplazamiento narrativo, parallax, reveals y progreso.
- Canvas ligero para partículas; se limita a elementos pequeños y se pausa fuera de viewport o con la pestaña oculta.
- CSS Grid, WebP y media diferida.
- GitHub Pages con GitHub Actions.

## Escenas
1. Apertura nocturna del 31 de diciembre.
2. Primer encuentro.
3. Primeras experiencias y fechas importantes.
4. Distancia y aprendizajes.
5. Interludio de recuerdos interactivos con tarjetas flip.
6. Galería mosaico con lightbox.
7. Escena independiente de video, sin texto superpuesto.
8. Cierre de Año Nuevo con postal descargable.

## Editar textos y orden
Todo el texto principal se encuentra en `src/data/content.ts`:
- `content`: título, texto de apertura, cierre, fecha, rutas de medios y audio opcional.
- `scenes`: cada capítulo con su texto, selección de fotos y tono visual.
- `moments`: contenido de las tarjetas de recuerdos.

Usa placeholders neutros en lugar de nombres o apodos. No hay cuenta regresiva ni elementos ocultos.

## Sustituir recursos
- Fotografías: `src/assets/photos/foto-01.webp` a `foto-10.webp`.
- Video: `src/assets/media/recuerdo.mp4`.
- Póster: `src/assets/media/poster.webp`.
- Audio opcional: añade `public/media/ambiente.mp3` y asigna `ambientAudioSrc: "media/ambiente.mp3"` en `content.ts`.

Mantén los nombres o cambia las importaciones correspondientes. Las imágenes de escenas usan lazy loading y el video usa poster, playsInline y preload none.

## Ejecutar localmente
Requiere Node.js 22 o posterior.

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages
Cada push a `main` ejecuta instalación, TypeScript, build Vite y publicación del directorio `dist/`. `vite.config.ts` calcula el `base` a partir de `GITHUB_REPOSITORY`.

URL pública: https://metatonneoxd.github.io/carta-para-ti/

GitHub Pages no expira la publicación el 6 de enero; permanecerá activa mientras el repositorio y Pages continúen habilitados.

## Skills de OpenCode
En `.opencode/skills/` se incluyen las skills de referencia:
- `find-skills`
- `frontend-design`
- `web-animation-design`
- `vercel-react-best-practices`
- `web-design-guidelines`

Estas skills orientan el diseño editorial, el rendimiento, la accesibilidad, la arquitectura de React y el uso responsable de movimiento.

## Privacidad
El repositorio es público. Las fotografías, el video y los textos incluidos se publicarán de forma accesible desde internet. Comprueba que cuentas con autorización para compartir esos recuerdos.
