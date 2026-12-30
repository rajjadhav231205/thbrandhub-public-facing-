from pathlib import Path
from PIL import Image

def preview(path):
    target = path.parent / 'previews' / (path.stem + '.webp')
    target.parent.mkdir(exist_ok=True)
    with Image.open(path) as image:
        image.resize((384,384), Image.Resampling.LANCZOS).save(target,quality=94)

if __name__ == '__main__':
    for path in Path('public/icons/3d').glob('*.png'):
        if path.stem != 'hosteller-logo':
            preview(path)
