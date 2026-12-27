# Rebuilds sw.js: list of offline files with a fingerprint each, so an update downloads only what changed. Run after every version bump or new picture.
import os, re, hashlib, json
root = os.path.join(os.path.dirname(__file__), '..'); os.chdir(root)
v = re.search(r"const GAME_VERSION = '([^']+)'", open('src/index.html', encoding='utf8').read()).group(1)
arts = sorted(os.path.join(dp, f).replace(os.sep, '/') for dp, dn, fn in os.walk('art') for f in fn if not dp.endswith('manga') and f.endswith(('.jpg', '.png', '.webp', '.woff2')))
arts += ['art/audio/sfx.mp3', 'art/audio/m_menu.mp3', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png']
code = ['./', 'index.html', 'js/assets.js', 'js/chapters.js', 'js/special.js', 'js/story.js', 'js/arena.js', 'js/manga.js', 'js/spin3d.js', 'js/card3d.js', 'js/sfxmap.js', 'manifest.webmanifest']
M = {f: hashlib.md5(open(f, 'rb').read()).hexdigest()[:8] for f in arts}
tpl = open('sw.js', encoding='utf8').read()
tpl = re.sub(r"const CACHE = '[^']*';", "const CACHE = 'spin-%s';" % v, tpl); tpl = re.sub(r"const CODE = \[.*?\];", lambda m: "const CODE = %s;" % json.dumps(code), tpl, flags=re.S); tpl = re.sub(r"const ART = \{.*?\};", lambda m: "const ART = %s;" % json.dumps(M, separators=(',', ':')), tpl, flags=re.S)
open('sw.js', 'w', encoding='utf8').write(tpl); print('sw.js', v, len(M), 'art files')
