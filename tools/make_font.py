# Rebuild art/fonts/title.woff2 with every character the game uses. Run after adding new Chinese text. Needs fonttools + brotli.
import re,subprocess,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
t=''.join(open(R+f,encoding='utf8').read() for f in ['index.html','js/chapters.js','js/special.js','js/story.js','js/manga.js'])
c=set(re.findall(r'[\u3000-\u9fff\uff00-\uffef・★▶◆✕❚⚙↻⤢🔒]',t)); c|=set(map(chr,range(32,127)))
os.makedirs(R+'art/fonts',exist_ok=True); open('/tmp/chars.txt','w').write(''.join(sorted(c)))
subprocess.run(['pyftsubset','/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc','--font-number=3','--text-file=/tmp/chars.txt','--flavor=woff2','--output-file='+R+'art/fonts/title.woff2','--layout-features=','--no-hinting','--desubroutinize'],check=True)
print(len(c),os.path.getsize(R+'art/fonts/title.woff2')//1024,'KB')
