# Converts every PNG / JPG under art/ to WebP (smaller of lossy and lossless) and removes the original. Run after adding pictures or after tools/art/bake.js, then tools/make_sw.py.
import os, io
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); a = b = 0
for dp, _, fn in os.walk('art'):
    for f in fn:
        if not f.endswith(('.png', '.jpg')): continue
        p = os.path.join(dp, f); im = Image.open(p); im = im.convert('RGBA' if f.endswith('.png') else 'RGB'); best = None
        for o in ([dict(quality=88, alpha_quality=95), dict(lossless=True)] if f.endswith('.png') else [dict(quality=82)]):
            t = io.BytesIO(); im.save(t, 'WEBP', method=6, **o); best = t.getvalue() if best is None or len(t.getvalue()) < len(best) else best
        a += os.path.getsize(p); b += len(best); open(os.path.splitext(p)[0] + '.webp', 'wb').write(best); os.remove(p)
print('%.2f MB -> %.2f MB' % (a / 1e6, b / 1e6))
