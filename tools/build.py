# 把 src/index.html（平常改的原始檔，含註解與版本紀錄）縮小成網站用的 index.html。改完 src/index.html 一定要跑這支。
# 用法：python3 tools/build.py   需要 esbuild（ESBUILD 環境變數可改路徑）
import re, subprocess, os, gzip
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); os.chdir(R)
ES = os.environ.get('ESBUILD', '/home/claude/lab/node_modules/.bin/esbuild')
def es(code, *a): return subprocess.run([ES, '--log-level=error', '--charset=utf8', *a], input=code.encode(), capture_output=True, check=True).stdout.decode().strip()
s = src = open('src/index.html', encoding='utf8').read()
js = lambda m: '<script>' + es(m[1], '--loader=js', '--minify').replace('</script', '<\\/script') + '</script>'
s = re.sub(r'<script>(.*?)</script>', js, s, flags=re.S)
s = re.sub(r'<style>(.*?)</style>', lambda m: '<style>' + es(m[1], '--loader=css', '--minify-whitespace') + '</style>', s, flags=re.S)
s = s.replace('<head>', '<head>\n<!-- 自動產生，請改 src/index.html 再跑 tools/build.py -->', 1)
open('index.html', 'w', encoding='utf8').write(s)
z = lambda t: len(gzip.compress(t.encode(), 6)) // 1024
print('index.html 傳輸大小', z(src), '→', z(s), 'KB')
