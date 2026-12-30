# Hosteller 3D icons

The Icon Library’s 3D Assets tab contains 180 transparent 768 × 768 PNG renders. The catalogue and search keywords live in `src/data/iconData.js`.

To reproduce a render from the repository root, use Python 3.11 with bpy 4.3.0, numpy 1.26 and Pillow installed.

```sh
python scripts/render_clay.py bunk-bed coffee-mug
```

Omit the slugs to re-render the full collection. The website serves the finished images directly and requires no Blender installation.

The first 25 models and the shared orthographic studio live in `scripts/studio.py`. The remaining models are grouped by category. To reproduce the additional models, use `RES=800 SAMPLES=10 python scripts/render_clay.py stays travel experiences booking community work media interface`. Category arguments address only those additional models. Pass individual slugs to render specific models from either set.

Run `python scripts/check_icons.py` from the project root to check catalogue coverage, model names, transparency, centring, scale and unique pixel data. Append the original directory XLSX path to check the workbook order and labels too.
