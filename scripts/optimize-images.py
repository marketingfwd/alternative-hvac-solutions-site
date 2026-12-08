"""Builds public/images/*.webp from the originals in assets-src/.
Run: python3 scripts/optimize-images.py   (needs Pillow)
Prints the width/height of each output so markup can carry real dimensions."""
import json, os
from PIL import Image

SRC, OUT = 'assets-src', 'public/images'
HERO = {'mitsubishi-heat-pump-installation-san-carlos.jpg', 'mitsubishi-mini-split-installation-san-carlos-banner.jpg'}
LOGO_WIDTH = 400  # about 2x the largest size a logo is shown at
dims = {}
for name in sorted(os.listdir(SRC)):
    if os.path.isdir(os.path.join(SRC, name)):
        continue
    stem, ext = os.path.splitext(name)
    im = Image.open(os.path.join(SRC, name))
    if ext == '.webp' or (ext == '.png' and 'logo' not in stem):  # product cut-outs and photos already processed
        im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
        if im.width > 1000:
            im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
        im.save(f'{OUT}/{stem}.webp', quality=82, method=6)
        dims[f'{stem}.webp'] = im.size
        continue
    if ext == '.png':  # logos: lossless, keep transparency
        im = im.convert('RGBA')
        if im.width > LOGO_WIDTH:
            im = im.resize((LOGO_WIDTH, round(im.height * LOGO_WIDTH / im.width)), Image.LANCZOS)
        im.save(f'{OUT}/{stem}.webp', lossless=True, method=6)
        dims[f'{stem}.webp'] = im.size
        continue
    im = im.convert('RGB')
    widths = [im.width, 960] if name in HERO else [min(im.width, 1000)]
    for w in widths:
        out = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        suffix = '' if w == widths[0] else f'-{w}'
        out.save(f'{OUT}/{stem}{suffix}.webp', quality=74, method=6)
        dims[f'{stem}{suffix}.webp'] = out.size
# Photos used inside page copy: assets-src/content/ -> public/images/content/
os.makedirs(f'{OUT}/content', exist_ok=True)
for name in sorted(os.listdir(f'{SRC}/content')) if os.path.isdir(f'{SRC}/content') else []:
    stem = os.path.splitext(name)[0]
    im = Image.open(f'{SRC}/content/{name}')
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    if im.width > 1000:
        im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
    im.save(f'{OUT}/content/{stem}.webp', quality=76, method=6)
    dims[f'content/{stem}.webp'] = im.size
json.dump({k: list(v) for k, v in dims.items()}, open('src/data/image-dims.json', 'w'), indent=1)
print(f'{len(dims)} images written; sizes in src/data/image-dims.json')
