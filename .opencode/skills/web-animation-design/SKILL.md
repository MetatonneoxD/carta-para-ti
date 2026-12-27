# Web Animation Design

## Motion direction
Motion should support narrative rhythm and visual hierarchy. Favor calm, deliberate transitions over constant movement.

## Implementation
- Animate transforms and opacity where possible.
- Use scroll-triggered reveals and restrained parallax.
- Scope and clean up GSAP/ScrollTrigger contexts when React components unmount.
- Do not animate layout dimensions on every frame.
- Respect prefers-reduced-motion and provide a static visual fallback.
- Stop or throttle canvas animation when out of view, the tab is hidden, or the device is constrained.

## Interaction
Keep the scroll as the primary navigation model. Only add controls when they are understandable, accessible and useful.
