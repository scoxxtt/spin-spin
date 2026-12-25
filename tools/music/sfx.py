# Builds art/audio/sfx.mp3 + js/sfxmap.js from recorded CC0 one-shots (Kenney: impact and interface sounds, www.kenney.nl); air, fire and motors are generated.
# usage: python3 tools/music/sfx.py <folder holding all the packs' sound files>
import sys, subprocess, numpy as np, json, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; SRC = sys.argv[1]; rng = np.random.default_rng(7); cache = {}
def raw(n):
    if n not in cache:
        import re; f = re.sub('impact([A-Z])', lambda m: 'impact_' + m[1].lower(), n)
        p = next((f'{SRC}/{f}.{e}' for e in ('wav', 'ogg') if os.path.exists(f'{SRC}/{f}.{e}')), None)
        a = made(n) if p is None else np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy(); i = np.argmax(np.abs(a) > 0.02 * np.abs(a).max()); cache[n] = a[max(0, i - 40):] / np.abs(a).max()
    return cache[n]
def bp(a, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bp', fs=SR, output='sos'), a)
def made(n): # air, fire and motors: built from noise, there is no recording of them in the packs used
    k, i = n.rsplit('_', 1); i = int(i); t = lambda d: np.arange(int(d * SR)) / SR; w = lambda d: rng.standard_normal(int(d * SR)); brown = lambda d: (lambda b: b - sosfilt(butter(1, 20, 'lp', fs=SR, output='sos'), b))(np.cumsum(w(d)) * .02)
    if k == 'explosionCrunch': x = t(1.2); o = np.tanh((bp(w(1.2), 60, 700) * 6 * np.exp(-x * 5) + bp(w(1.2), 700, 5200) * 1.4 * np.exp(-x * 11)) * 2.2); c = np.zeros(len(x)); [c.__setitem__(slice(p, p + 400), c[p:p + 400] + rng.standard_normal(400) * np.exp(-np.arange(400) / 60) * np.exp(-p / SR * 5)) for p in rng.integers(0, int(.7 * SR), 46)]; return o + bp(c, 900, 6500) * .9
    if k == 'lowFrequency_explosion': x = t(2); return np.tanh((bp(w(2), 28, 170) * 14 * np.exp(-x * 2.6) + bp(w(2), 170, 1100) * 1.2 * np.exp(-x * 7)) * 1.4) * np.minimum(1, x * 90)
    if k == 'thrusterFire': x = t(1.4); return bp(w(1.4), 120, 900) * (1 + .5 * bp(w(1.4), 6, 40) * 12) + bp(w(1.4), 900, 5200) * .5
    if k in ('spaceEngineLow', 'spaceEngineLarge', 'engineCircular'): x = t(3); f = {'spaceEngineLow': 46, 'spaceEngineLarge': 62, 'engineCircular': 118}[k]; j = np.cumsum(bp(w(3), .8, 14) * .6) / SR; ph = 2 * np.pi * f * (x + j * .05); o = sum(np.sin(ph * m + m) / m ** 1.15 * (1 + .3 * np.sin(2 * np.pi * (3.1 + m * .37) * x + m)) for m in range(1, 14)); return np.tanh(o * .8) + bp(w(3), 300, 2600) * .5 * (.6 + .4 * np.sin(ph))
    if k == 'forceField': x = t(1.6); return sum(np.sin(2 * np.pi * f * x + 3 * np.sin(2 * np.pi * (5 + q) * x)) * np.exp(-x * (1.5 + q * .5)) for q, f in enumerate((220, 331, 442, 665, 1108))) * .4 + bp(w(1.6), 1400, 6500) * .5 * np.exp(-x * 2.4) * (.5 + .5 * np.sin(2 * np.pi * 31 * x))
    if k == 'laserLarge': x = t(.8); return np.sin(2 * np.pi * np.cumsum(90 + 900 * np.exp(-x * 6)) / SR) * np.exp(-x * 4) + bp(w(.8), 500, 3000) * .5 * np.exp(-x * 9)
    if k in ('doorOpen', 'doorClose'): x = t(.7); return mix(bp(w(.7), 1500, 6000) * .4 * np.exp(-x * 6) * np.minimum(1, x * 30), np.concatenate([np.zeros(int((.18 if k == 'doorOpen' else .05) * SR)), raw(f'impactPlate_medium_00{i}') * .9]))
    raise KeyError(n)
def S(n, v=1, r=1, at=0, hp=0, lp=0, dur=None, fade=0.0, fi=0.0): # sample: gain, speed, start, filters, cut
    a = raw(n); x = np.arange(0, len(a) - 1, r); a = np.interp(x, np.arange(len(a)), a)
    if hp: a = sosfilt(butter(2, hp, 'hp', fs=SR, output='sos'), a)
    if lp: a = sosfilt(butter(2, lp, 'lp', fs=SR, output='sos'), a)
    if dur: a = a[:int(dur * SR)]
    if fade: k = min(len(a), int(fade * SR)); a[-k:] *= np.linspace(1, 0, k) ** 1.5
    if fi: k = min(len(a), int(fi * SR)); a[:k] *= np.linspace(0, 1, k)
    return np.concatenate([np.zeros(int(at * SR)), a * v])
def mix(*L): o = np.zeros(max(map(len, L))); [o.__setitem__(slice(0, len(a)), o[:len(a)] + a) for a in L]; return o
def noise(d, f0, f1, v, at=0, q=1.2, shape=2): # moving air
    n = int(d * SR); w = rng.standard_normal(n + 2048); o = np.zeros(n + 2048); H = 512; win = np.hanning(1024); fr = np.fft.rfftfreq(1024, 1 / SR)
    for i in range(0, n, H): u = i / n; f = f0 * (f1 / f0) ** u; o[i:i + 1024] += np.fft.irfft(np.fft.rfft(w[i:i + 1024] * win) * np.exp(-(np.log2(np.maximum(fr, 20) / f) * q) ** 2))
    e = np.sin(np.pi * np.linspace(0, 1, n) ** (1 / shape)) ** 2; o = o[:n] * e; return np.concatenate([np.zeros(int(at * SR)), o / np.abs(o).max() * v])
def ring(f, d, v, at=0, modes=((1, 1, 1), (2.76, .55, .7), (5.4, .32, .45), (8.93, .16, .3), (1.006, .5, .9))): # steel bar / rim partials, slightly detuned so it shimmers
    t = np.arange(int(d * SR)) / SR; o = sum(a * np.sin(2 * np.pi * f * m * t + rng.random() * 6) * np.exp(-t * 6.9 / (d * k)) for m, a, k in modes if f * m < 16000); o[:44] *= np.linspace(0, 1, 44); return np.concatenate([np.zeros(int(at * SR)), o / np.abs(o).max() * v])
def boom(f0, f1, d, v, at=0): t = np.arange(int(d * SR)) / SR; f = f1 + (f0 - f1) * np.exp(-t * 22); o = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5 / d); return np.concatenate([np.zeros(int(at * SR)), np.tanh(o * 1.6) * v])
def room(a, wet=.25, d=.7, lp=5200): n = int(d * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / d); ir = sosfilt(butter(1, lp, 'lp', fs=SR, output='sos'), ir); [ir.__setitem__(int(k * SR), ir[int(k * SR)] + g) for k, g in ((.007, 5), (.013, 4), (.021, 3), (.034, 2.4))]; ir /= np.sqrt((ir ** 2).sum()); w = fftconvolve(a, ir); return mix(a, w * wet * 1.6)
def fin(a, pk=.9, drive=1.0, tail=.03): a = np.tanh(a / np.abs(a).max() * drive); a = a / np.abs(a).max() * pk; e = np.nonzero(np.abs(a) > .0035)[0]; a = a[:e[-1] + 1]; k = min(len(a), int(tail * SR)); a[-k:] *= np.linspace(1, 0, k); return a
B = {}
def put(n, a, **k): B.setdefault(n, []).append(fin(a, **k))
for i in range(5): # steel on steel
    f = [2150, 2480, 1890, 2730, 2320][i]; put('clash', room(mix(S(f'impactMetal_medium_00{i}', .9, 1.12), S(f'impactPlate_light_00{i}', .5, 1.25), ring(f, .42, .30), S(f'impactGeneric_light_00{i}', .35, 1.4, hp=1800)), .16, .4), drive=1.3)
    put('crash', room(mix(S(f'impactMetal_heavy_00{i}', 1, .9), S(f'impactPlate_heavy_00{i}', .8, .85), S(f'impactMining_00{i}', .5, 1), ring(f * .62, .8, .30), ring(f * 1.3, .5, .14), boom(130, 46, .34, .85)), .24, .7), drive=1.7)
    if i < 4: put('wall', room(mix(S(f'impactPlate_medium_00{i}', .9, .8), S(f'impactGeneric_light_00{i}', .5, .8), boom(105, 55, .16, .6)), .2, .5), drive=1.3); put('tap', mix(S(f'click_00{i + 1}', .8, 1.0), S(f'impactGeneric_light_00{i}', .2, 1.8, hp=900)), pk=.7)
for i in range(3):
    put('thump', mix(S(f'impactPunch_heavy_00{i}', .9, .72), boom(110, 34, .5, 1), S(f'impactSoft_heavy_00{i}', .6, .7)), drive=1.5)
    put('burst', room(mix(S(f'explosionCrunch_00{i}', 1, .85), S(f'impactGlass_heavy_00{i}', .55, .9, at=.015), S(f'impactPlate_heavy_00{i + 1}', .7, .8), *[S(f'impactMetal_light_00{(i + k) % 5}', .34 - .04 * k, 1.1 + .12 * k, at=.14 + .085 * k + .02 * i) for k in range(5)], boom(120, 30, .7, .9)), .3, 1.1), drive=1.6)
    put('evade', mix(noise(.26, 900 + 200 * i, 4200, .9), noise(.2, 300, 900, .4, .02)), pk=.6); put('flip', mix(noise(.13, 1500, 5200, .6), S(f'drop_00{i + 1}', .35, 1.5), S(f'scratch_00{i + 1}', .3, 1.6, dur=.12, fade=.05)), pk=.6)
    put('latch', room(mix(S(f'impactMetal_light_00{i}', .7, .8), S(f'doorOpen_00{i}', .7, 1.3, dur=.4, fade=.2), S(f'switch_00{i + 1}', .6, .8), noise(.35, 5000, 8000, .22, .05)), .2, .5), drive=1.2)
put('shield', room(mix(S('forceField_000', .9, 1.1, dur=.7, fade=.4), ring(740, .8, .3), S('impactGlass_light_001', .3, .8)), .3, .9), pk=.75)
put('launch', room(mix(S('impactMetal_light_002', .6, 1.1), *[S('impactMetal_light_00%d' % (k % 5), .22 + .03 * k, 1.3 + .05 * k, at=.05 + .30 * (1 - (1 - k / 9) ** 1.7), dur=.05, fade=.03) for k in range(9)], noise(.75, 260, 2600, .75, .1, shape=1.4), S('thrusterFire_001', .55, 1.1, at=.28, dur=.6, fade=.45, fi=.1), S('impactPlate_medium_002', .7, 1, at=.36), boom(90, 42, .35, .7, .36)), .2, .6), drive=1.3)
put('rail', room(mix(noise(.6, 500, 5200, .7, shape=1.3), S('engineCircular_002', .55, 1.6, dur=.6, fade=.3, fi=.05), S('impactMetal_light_003', .5, 1.2), ring(1900, .5, .16, .04)), .2, .5), pk=.75)
put('boost', mix(S('thrusterFire_000', .9, 1.25, dur=.65, fade=.45), noise(.5, 350, 2800, .6), S('impactPunch_medium_001', .5, .8), boom(95, 48, .22, .5)), drive=1.3, pk=.8)
put('ex', room(mix(noise(.42, 300, 6500, .5, shape=3), S('forceField_002', .6, 1.3, dur=.5, fade=.3), S('laserLarge_002', .3, .55, at=.3, lp=3500), S('lowFrequency_explosion_000', 1, 1.1, at=.36, dur=1.1, fade=.8), S('impactMetal_heavy_002', .7, .7, at=.36), ring(523, 1.3, .22, .36), ring(784, 1.2, .16, .36), boom(140, 34, .7, .9, .36)), .32, 1.2), drive=1.5)
put('revive', room(mix(S('forceField_004', .6, .8, dur=1.2, fade=.7, fi=.2), noise(.9, 300, 4200, .35, shape=2.5), *[ring(f, 1.3, .3, .12 + .13 * k) for k, f in enumerate((392, 523, 659, 784))]), .4, 1.4), pk=.8)
put('gate', room(mix(noise(1.0, 1800, 160, .7, shape=.7), S('doorClose_001', .6, .7), S('lowFrequency_explosion_001', .9, .9, at=.25, dur=1.3, fade=1), boom(80, 30, .9, .8, .25)), .35, 1.4), drive=1.4)
for k, r in enumerate((1.0, 1.12, 1.26)): put('beat', room(mix(S('impactPunch_heavy_002', .9, .8), S('impactPlate_heavy_001', .5, .7 * r), boom(150, 44, .32, 1), S('impactMetal_medium_003', .3, r), ring(392 * r, .5, .14)), .25, .7), drive=1.5)
put('bell', room(mix(S('impactBell_heavy_001', .9, 1.1), S('impactMetal_light_001', .3, 1)), .25, 1.0), pk=.8)
put('spin', room(mix(S('lowFrequency_explosion_000', .9, 1.2, dur=1.4, fade=1), S('impactPlate_heavy_000', .8, .7), S('impactBell_heavy_002', .5, .8), S('spaceEngineLarge_001', .5, 1.4, dur=1.3, fade=1), noise(1.3, 400, 3200, .55, .05, shape=1.2), S('thrusterFire_003', .5, 1, at=.1, dur=1.1, fade=.8), boom(130, 32, .8, 1)), .35, 1.4), drive=1.7)
put('attach', mix(S('impactMetal_light_004', .7, 1.35), S('switch_002', .5, 1.2), ring(1560, .25, .16)), pk=.6)
put('tick', mix(S('tick_001', .8, 1), S('click_003', .3, 1.5)), pk=.45)
put('reveal', room(mix(S('impactGlass_light_000', .6, 1), noise(.6, 2500, 9000, .28, shape=2), *[ring(f, 1.0, .34, .02 + .075 * k, ((1, 1, 1), (3, .35, .5), (4.2, .18, .3))) for k, f in enumerate((784, 988, 1175, 1568))], S('impactBell_heavy_003', .28, 1.9, at=.3)), .4, 1.3), pk=.8)
put('win', room(mix(*[mix(ring(f, 1.1, .5, .12 * k, ((1, 1, 1), (2, .4, .8), (3, .25, .5), (4.2, .15, .3))), S('impactBell_heavy_00%d' % (k % 5), .2, f / 520, at=.12 * k)) for k, f in enumerate((523, 659, 784, 1047, 1319))], S('impactPlate_heavy_002', .5, .8, at=.48), boom(110, 40, .5, .7, .48)), .38, 1.5), drive=1.2)
put('lose', room(mix(*[ring(f, 1.2, .5, .2 * k, ((1, 1, 1), (2, .3, .7), (2.76, .2, .4))) for k, f in enumerate((392, 349, 311, 233))], S('impactSoft_heavy_001', .6, .6, at=.6), boom(80, 34, .7, .6, .6)), .4, 1.4), pk=.8)
def loop(a, n): n = int(n * SR); x = int(.25 * SR); a = a[:n + x].copy(); k = np.linspace(0, 1, x); h = a[:n].copy(); h[:x] = h[:x] * np.sqrt(k) + a[n:n + x] * np.sqrt(1 - k); return h
def tile2(n, r, d):
    a = S(n, 1, r); a = a[int(.12 * len(a)):int(.85 * len(a))]; x = len(a) // 3; w = np.ones(len(a)); w[:x] = np.sqrt(np.linspace(0, 1, x)); w[-x:] = w[:x][::-1]; o = np.zeros(int(d * SR) + 2 * len(a)); i = 0
    while i < int(d * SR) + len(a) // 2: o[i:i + len(a)] += a * w; i += len(a) - x
    return o[x:x + int(d * SR)]
t = np.arange(int(2.5 * SR)) / SR; sw = .62 + .38 * np.sin(2 * np.pi * 16 * t); wh = sosfilt(butter(2, [500, 2600], 'bp', fs=SR, output='sos'), rng.standard_normal(len(t))); sc = sosfilt(butter(2, [2800, 5200], 'bp', fs=SR, output='sos'), rng.standard_normal(len(t))) # a heavy disc cutting the air, its tip grinding on steel
B['whir'] = [(lambda h: h / np.abs(h).max() * .8)(loop(wh / wh.std() * .16 * sw + sc / sc.std() * .06 * (.5 + .5 * np.sin(2 * np.pi * 8 * t + 1)) ** 2 + .30 * tile2('spaceEngineLow_002', 1.2, 2.5) / 1 + .10 * tile2('engineCircular_001', .8, 2.5), 2.0))]
out = [np.zeros(int(.1 * SR)), np.r_[.95, -.95, np.zeros(int(.15 * SR) - 2)]]; pos = sum(map(len, out)); M = {}
for n, L in B.items():
    for a in L: M.setdefault(n, []).append([round(pos / SR - .1, 5), round(len(a) / SR, 5)]); g = np.zeros(int(.06 * SR)); out += [a, g]; pos += len(a) + len(g)
x = np.concatenate(out); root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); os.makedirs(f'{root}/art/audio', exist_ok=True); (np.clip(x, -1, 1) * 32767).astype('<i2').tofile('/tmp/sfx.pcm')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/sfx.pcm', '-c:a', 'libmp3lame', '-b:a', '112k', f'{root}/art/audio/sfx.mp3'], check=True)
open(f'{root}/js/sfxmap.js', 'w').write('// made by tools/music/sfx.py: where each sound sits in art/audio/sfx.mp3, in seconds after the marker click [start, length]\nconst SFX_MAP = ' + json.dumps(M, separators=(',', ':')) + ';\n'); print(round(len(x) / SR, 1), 's', os.path.getsize(f'{root}/art/audio/sfx.mp3') // 1024, 'KB', {k: len(v) for k, v in M.items()})
