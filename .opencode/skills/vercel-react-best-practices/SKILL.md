# React Best Practices

## Component architecture
- Keep components small and organized by responsibility.
- Keep editorial content and asset references in central data modules.
- Use stable keys in lists and avoid unnecessary state.
- Avoid effects for values that can be derived during render.
- Clean up observers, listeners, animation contexts and scheduled frames.

## Performance
- Lazy-load below-the-fold images.
- Use responsive WebP assets and explicit intrinsic dimensions where possible.
- Keep video preload disabled until near the viewport; always provide a poster and playsInline.
- Avoid re-rendering a large page for scroll progress; use CSS transforms or GSAP/ScrollTrigger.
- Keep canvas particle count low and pause it when not visible or when the document is hidden.

## TypeScript
- Keep strict mode enabled.
- Make content types explicit and avoid untyped event handlers.
- Validate that the production build passes type checking.
