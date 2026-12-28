# TH Gradient Lab — Motion System

## Purpose
The Motion Studio animates the selected Hosteller gradient itself, rather than relying only on decorative motion overlays. The Generator starts with Linear Sweep playing automatically, so the selected colour field moves immediately. The selected gradient and motion settings are passed from shared React state into the Generator preview and all curated Use Case previews.

## Motion treatments

1. **Still** — no animated layer; the selected gradient remains static.
2. **Linear Sweep** — the selected gradient pans across the composition while a soft colour band travels through it.
3. **Dispersed** — diffused colour blooms drift while small light particles float through the composition.
4. **Halftone Drift** — the gradient shifts beneath a moving halftone dot field.
5. **Radial Pulse** — a soft radial light field expands and contracts over the selected gradient.
6. **Liquid Flow** — overlapping colour fields drift, rotate and scale to create an organic flow.
7. **Grain & Texture** — the selected gradient slowly pans beneath a subtle animated grain layer.

## Controls
- **Speed** changes animation duration.
- **Intensity** changes effect opacity and visual strength.
- **Direction** sets the motion direction for directional treatments.
- **Play / Pause** starts or freezes the active CSS animations.
- **Restart motion** restores the default Linear Sweep treatment and starts playback. Choose Still to disable animation.

## Integration rules
- Generator live preview: motion enabled.
- Curated Use Case previews: inherit the same selected gradient and motion settings.
- Directory: remains static by design.
- Inspiration references: remain static source material.
- `prefers-reduced-motion: reduce`: all motion animations are disabled.

## Implementation
Motion is implemented locally with CSS keyframes and layered gradients in `src/styles.css`. The reusable `MotionLayer.jsx` component receives `settings`, `colors`, and the current `gradientCSS`. No remote animation assets, animation APIs, or external services are required.
