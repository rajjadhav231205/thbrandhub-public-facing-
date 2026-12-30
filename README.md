# TH Brand Hub — Gradient Studio

A local-first React + Vite workspace for The Hosteller brand foundation, gradient exploration, references and curated applications.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Navigation

The left navigation follows the accordion hierarchy shown in the IBM Design Language reference:

- Philosophy
- Gallery
- Typography: Typeface, Type basics, Type scale
- Color
- Gradients: Generator, Directory, References
- Logo, Iconography, Illustration, Photography, Data visualization, Layout and Animation
- Resources, What's new and Help

The Infographics section is intentionally omitted. The first screen is Home, with a central responsive search field. Press `Command + Space` on macOS or `Control + Space` on Windows/Linux to open quick search.

## Keyboard search note

On macOS, `Command + Space` may be reserved by Spotlight. If the browser does not receive the shortcut, change or disable the Spotlight keyboard shortcut in macOS System Settings → Keyboard → Keyboard Shortcuts → Spotlight. The on-screen search buttons remain available.

## Local assets

- Hosteller logo variants live in `public/`.
- Supplied visual research lives in `public/inspirations/references/`.
- Reference metadata is indexed in `src/data/references.js`.
- Brand guideline summaries are in `src/data/brandGuidelines.js`.

The official Hosteller Brand Foundation remains the source of truth for approved rules and master assets: https://th-brand-foundation.vercel.app/


## Local icon library

Open **Brand Foundation → Iconography → Icon Library**.

The complete Phosphor SVG collection is bundled in `public/icons/phosphor/`:
- 1,512 unique icons
- 6 weights: Regular, Light, Thin, Bold, Fill and Duotone
- 9,072 local SVG files in total
- 7 preview sizes: 16, 20, 24, 32, 48, 64 and 96px
- 180 custom Hosteller 3D PNG assets in `public/icons/3d/`

The icon viewer loads SVGs from the local project. It does not redirect to an icon website, use a remote CDN, or require the Phosphor React package. Search, category filters, weight controls, colour controls, local SVG copy and download are included.

No special icon setup is required beyond the normal project install:

```bash
npm install
npm run dev
```


## Integrated Photo Studio

The original Hosteller Photo Studio is integrated as an internal page under **Photography → Photo Studio**. It uses the main Brand Hub sidebar and home search; it does not open a separate site or local port.

Included builders:
- Hostel photography: Exterior, Interior, Mix and Freehand
- Food photography
- People photography
- Travel photography
- Events category placeholder
- Original questionnaire logic, prompt construction, reference image upload and copy-image utilities

Photo Studio reference images and Hosteller mark are bundled in `public/photo-studio/`. Large reference PNGs were converted to WebP for a smaller project download.

The Photo Studio UI styles are scoped to its embedded wrapper so its original components do not override the Brand Hub navigation or global layout. The UI uses the `@phosphor-icons/react` dependency included in `package.json`.

Run the entire hub with the same commands:

```bash
npm install
npm run dev
```
