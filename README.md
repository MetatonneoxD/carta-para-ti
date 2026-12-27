# Midnight to Morning — Feliz Año Nuevo 2027

Experiencia visual cinematográfica para despedir 2026 y recibir 2027. No es una carta tradicional: es una secuencia de escenas con scroll, fotografías, luz, grano sutil y un cierre descargable.

## Stack
- Vite + React + TypeScript.
- GSAP 3.15.1 + ScrollTrigger para parallax, reveals y línea de lectura.
- Canvas ligero para partículas (se detiene fuera de viewport, al ocultar la pestaña y con `prefers-reduced-motion`).
- CSS Grid como sistema de composición en desktop y móvil.
- GitHub Pages mediante GitHub Actions.

## Escenas
1. Apertura nocturna del 31 de diciembre.
2. Primer encuentro.
3. Primeras veces y recuerdos.
4. Distancia y aprendizajes.
5. El lado bueno de compartir tiempo.
6. Metas y aprendizajes como pareja.
7. Galería de fotografías.
8. Video enmarcado.
9. Cierre de Año Nuevo.

## Edición modular
- `src/data/content.ts`: textos, títulos, orden de escenas, rutas y galería.
- `src/assets/photos/`: fotografías WebP.
- `src/assets/media/`: video fuente y póster.
- `src/components/`: Canvas de partículas, motivos SVG, galería y postal.
- `src/styles.css`: sistema de grids, paleta, tipografía y responsive.
- `scripts/prepare-media.mjs`: copia video y póster a `public/media/` antes del build.

Para cambiar recursos, conserva los nombres `foto-01.webp` a `foto-10.webp`, `recuerdo.mp4` y `poster.webp`, o cambia las referencias correspondientes en `src/data/content.ts`.

## Build local
```bash
npm install
npm run dev
npm run build
npm run preview
```

Node 22 o superior.

## GitHub Pages
Cada push a `main` instala dependencias, prepara multimedia, ejecuta `tsc -b` y `vite build`, y publica `dist/` con GitHub Pages. La ruta base Vite se deriva automáticamente de `GITHUB_REPOSITORY`.

URL: https://metatonneoxd.github.io/carta-para-ti/

No hay fecha de expiración programada: permanecerá publicada mientras el repositorio y GitHub Pages estén habilitados.

## Texto y privacidad
Los textos de las escenas se basan en el mensaje original proporcionado para este proyecto, conservando sus recuerdos y retirando los apodos/nombres propios para respetar la especificación. Los medios pertenecen al material que se compartió para la experiencia. El repositorio es público: todos los recursos y textos que subas estarán accesibles desde internet.
