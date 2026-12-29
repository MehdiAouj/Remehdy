"""Put full-size pictures in place: python tools/hd.py src.png site/name [src site/name ...]"""
import sys
from PIL import Image
a = sys.argv[1:]
for src, dst in zip(a[::2], a[1::2]):
    site, name = dst.split('/')
    im = Image.open(src).convert('RGB')
    im.thumbnail((1400, 1400), Image.LANCZOS)
    out = f'sites/{site}/img/{name}.jpg'
    im.save(out, quality=82, optimize=True, progressive=True)
    print(out, im.size)
