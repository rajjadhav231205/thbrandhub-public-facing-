"""Audit the shipped renders against the site catalogue and the modelling sources.

Run from the project root with Python 3.11 and Pillow. Optionally pass the original
directory workbook to compare the exact labels, row order and category boundaries.
"""
import ast
import hashlib
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image

def workbook(path):
    with zipfile.ZipFile(path) as xlsx:
        strings = []
        if 'xl/sharedStrings.xml' in xlsx.namelist():
            strings = [''.join(item.itertext()) for item in ET.fromstring(xlsx.read('xl/sharedStrings.xml'))]
        for i in range(2, 10):
            sheet = ET.fromstring(xlsx.read(f'xl/worksheets/sheet{i}.xml'))
            labels = []
            for row in sheet.findall('.//{*}row'):
                cells = row.findall('{*}c')
                if len(cells) < 2 or cells[0].get('t') == 's' or not cells[0].findtext('{*}v', '').replace('.','').isdigit():
                    continue
                c = cells[1]
                value = strings[int(c.findtext('{*}v'))] if c.get('t') == 's' else ''.join(c.itertext())
                if value:
                    labels.append(value)
            yield labels

def check():
    categories = ['stays','travel','experiences','booking','community','work-living','media','interface']
    data = Path('src/data/iconData.js').read_text()
    entries = re.findall(r"^  clay\('([^']+)', '([^']+)'", data, re.M)
    groups = [[name for name,cat in entries if cat == key] for key in categories]
    assert list(map(len,groups)) == [32,28,32,22,16,20,12,18]
    if len(sys.argv) > 1:
        for cat, group, expected in zip(categories, groups, workbook(sys.argv[1]), strict=True):
            assert group == expected, (cat, set(group) ^ set(expected))
    names = {name.lower().replace(' ','-') for name,_ in entries}
    assert len(entries) == len(names) == 180
    models = []
    for file in Path('scripts').glob('*.py'):
        tree = ast.parse(file.read_text())
        for fn in tree.body:
            if not isinstance(fn, ast.FunctionDef):
                continue
            for call in ast.walk(fn):
                if isinstance(call, ast.Call) and isinstance(call.func, ast.Name) and call.func.id in ('draw','render') and isinstance(call.args[0],ast.Constant):
                    name = call.args[0].value
                    assert fn.name.removeprefix('icon_').replace('_','-') == name, name
                    models.append(name)
    assert len(models) == 180 and set(models) == names, (len(models), set(models)^names)
    digests = set()
    missing = []
    extents = []
    for name in sorted(names):
        path = Path('public/icons/3d') / (name+'.png')
        if not path.exists():
            missing.append(name)
            continue
        with Image.open(path) as image:
            assert image.size == (768,768) and image.mode == 'RGBA', name
            digest = hashlib.sha256(image.tobytes()).digest()
            assert digest not in digests, name
            digests.add(digest)
            left,top,right,bottom = image.getchannel('A').point(lambda a: 255 if a>127 else 0).getbbox()
            assert min(left,top,768-right,768-bottom) >= 32, name
            assert max(abs(left+right-768), abs(top+bottom-768)) <= 8, name
            extent = max(right-left,bottom-top)/768
            assert .65 < extent < .9, (name,extent)
            extents.append((extent,name))
    print(len(digests), 'unique 768px transparent assets. Extremes', min(extents), max(extents))
    assert not missing, missing

if __name__ == '__main__':
    check()
