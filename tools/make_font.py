# Rebuild the title font from the characters the game uses. Run after adding new Chinese text, before tools/build.py. Needs fonttools + brotli.
# title.woff2 = everything the menus use (waits in the loading bar); title2.woff2 = characters only found in chapter texts and comics (fetched after it)
import re,subprocess,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
rd=lambda f:open(R+f,encoding='utf8').read()
P=r'[\u3000-\u9fff\uff00-\uffef・★▶◆✕❚⚙↻⤢🔒]'
h=rd('src/index.html'); core=re.sub(r'/\* SPIN! SPIN! \(formerly.*?\*/','',h,flags=re.S); core=re.sub(r'(?m)(?<=[;})\],\s])// [^\n`]*$','',core); core=core.replace(re.search(r"const FONT2 = '(.)'",core)[0],'')
a=set(re.findall(P,core))|set(map(chr,range(32,127)))
b=set(re.findall(P,''.join(rd(f) for f in ['js/chapters.js','js/special.js','js/story.js','js/arena.js','js/manga.js'])))-a
os.makedirs(R+'art/fonts',exist_ok=True)
for c,f in ((a,'title'),(b,'title2')):
    open('/tmp/chars.txt','w').write(''.join(sorted(c))); o=R+f'art/fonts/{f}.woff2'
    subprocess.run(['pyftsubset','/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc','--font-number=3','--text-file=/tmp/chars.txt','--flavor=woff2','--output-file='+o,'--layout-features=','--no-hinting','--desubroutinize'],check=True)
    print(f,len(c),os.path.getsize(o)//1024,'KB')
h=re.sub(r"const FONT2 = '.'",f"const FONT2 = '{sorted(b)[len(b)//2]}'",h); h=re.sub(r'unicode-range:[^}]*(?=\})','unicode-range:'+','.join('U+%X'%ord(c) for c in sorted(b)),h,count=1)
open(R+'src/index.html','w',encoding='utf8').write(h)
