# Photo Studio integration

The Hosteller Photo Studio is part of the same React + Vite application.

## Route
- Sidebar: Photography → Photo Studio
- Home / quick search: search for “Photo Studio”
- Photography guideline page: Open local Photo Studio

## What was integrated
- The Photo Studio overview and category selector
- Hostel workflow: Exterior, Interior, Mix and Freehand
- Food, People and Travel prompt builders
- Events placeholder
- Destination context rules and brand colour direction helpers
- Reference image upload and copy-image utilities

## Local assets
All Photo Studio images are stored under `public/photo-studio/`.
The reference images are WebP conversions of the supplied originals. The Hosteller mark is retained as PNG.

## Architecture
- `src/components/photo-studio/PhotoStudio.jsx` embeds the workspace.
- `src/components/photo-studio/App.jsx` contains the original Photo Studio flow.
- The Photo Studio's app styles are scoped under `.photo-studio-embedded`.
- The original Photo Studio sidebar and top bar are hidden in the embedded view; the main Brand Hub shell stays in control.

No separate local server or external site is opened.
