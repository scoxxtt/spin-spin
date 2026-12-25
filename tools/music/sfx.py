# Builds art/audio/sfx.mp3 + js/sfxmap.js from recorded CC0 one-shots (Kenney packs, OpenGameArt picks from the npm package game-sound-effects, real guns from The Free Firearm Sound Library, glitches and hits from adbertiser-sfx).
# usage: python3 tools/music/sfx.py <folder holding all the packs' sound files>
import sys, subprocess, numpy as np, json, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; SRC = sys.argv[1]; rng = np.random.default_rng(7); cache = {}
def raw(n):
    if n not in cache:
        p = next(f'{SRC}/{n}.{e}' for e in ('wav', 'ogg', 'mp3') if os.path.exists(f'{SRC}/{n}.{e}'))
        a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy(); i = np.argmax(np.abs(a) > 0.06 * np.abs(a).max()); cache[n] = a[max(0, i - 60):] / np.abs(a).max()
    return cache[n]
def bp(a, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bp', fs=SR, output='sos'), a)
def S(n, v=1, r=1, at=0, hp=0, lp=0, dur=None, fade=0.0, fi=0.0, dec=0, frm=0): # sample: gain, speed, start, filters, cut
    a = raw(n); x = np.arange(0, len(a) - 1, r); a = np.interp(x, np.arange(len(a)), a)
    if hp: a = sosfilt(butter(2, hp, 'hp', fs=SR, output='sos'), a)
    if lp: a = sosfilt(butter(2, lp, 'lp', fs=SR, output='sos'), a)
    if frm: a = a[int(frm * SR):]
    if dec: a = a * np.exp(-np.arange(len(a)) / SR * dec)
    if dur: a = a[:int(dur * SR)]
    if fade: k = min(len(a), int(fade * SR)); a[-k:] *= np.linspace(1, 0, k) ** 1.5
    if fi: k = min(len(a), int(fi * SR)); a[:k] *= np.linspace(0, 1, k)
    return np.concatenate([np.zeros(int(at * SR)), a * v])
def mix(*L): o = np.zeros(max(map(len, L))); [o.__setitem__(slice(0, len(a)), o[:len(a)] + a) for a in L]; return o
def noise(d, f0, f1, v, at=0, q=1.2, shape=2): # moving air
    n = int(d * SR); w = rng.standard_normal(n + 2048); o = np.zeros(n + 2048); H = 512; win = np.hanning(1024); fr = np.fft.rfftfreq(1024, 1 / SR)
    for i in range(0, n, H): u = i / n; f = f0 * (f1 / f0) ** u; o[i:i + 1024] += np.fft.irfft(np.fft.rfft(w[i:i + 1024] * win) * np.exp(-(np.log2(np.maximum(fr, 20) / f) * q) ** 2))
    e = np.sin(np.pi * np.linspace(0, 1, n) ** (1 / shape)) ** 2; o = o[:n] * e; return np.concatenate([np.zeros(int(at * SR)), o / np.abs(o).max() * v])
def boom(f0, f1, d, v, at=0): t = np.arange(int(d * SR)) / SR; f = f1 + (f0 - f1) * np.exp(-t * 22); o = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5 / d); return np.concatenate([np.zeros(int(at * SR)), np.tanh(o * 1.6) * v])
def room(a, wet=.25, d=.7, lp=5200): n = int(d * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / d); ir = sosfilt(butter(1, lp, 'lp', fs=SR, output='sos'), ir); [ir.__setitem__(int(k * SR), ir[int(k * SR)] + g) for k, g in ((.007, 5), (.013, 4), (.021, 3), (.034, 2.4))]; ir /= np.sqrt((ir ** 2).sum()); w = fftconvolve(a, ir); return mix(a, w * wet * 1.6)
def fin(a, pk=.9, drive=1.0, tail=.03): a = np.tanh(a / np.abs(a).max() * drive); a = a / np.abs(a).max() * pk; e = np.nonzero(np.abs(a) > .0035)[0]; a = a[:e[-1] + 1]; k = min(len(a), int(tail * SR)); a[-k:] *= np.linspace(1, 0, k); return a
B = {}
def put(n, a, **k): B.setdefault(n, []).append(fin(a, **k))
def crush(a, bits=5, hold=6): b = np.repeat(a[::hold], hold)[:len(a)]; return np.round(b * 2 ** bits) / 2 ** bits # cheap converter: digital damage
def stut(a, L, n, g=.012): k = int(L * SR); return np.concatenate([np.r_[a[:k] * (1 - .12 * q), np.zeros(int(g * SR))] for q in range(n)]) # the same slice jammed n times
# no pure tones anywhere: blades, guns, slabs of steel, air, broken electronics
for i in range(5):
    hm = ['hammer-3', 'hammer-4', 'hammer-5', 'clang-4', 'metalClick'][i]; dk = ['drawKnife1', 'knifeSlice', 'drawKnife2', 'knifeSlice2', 'reload-3'][i]
    put('clash', room(mix(S(hm, .95, .86), S(dk, .5, 1.1, dur=.2, fade=.12), S(f'impactPlate_medium_00{i}', .8, .8, dec=9), S(f'impactMetal_heavy_00{i}', .4, .62, dec=26), boom(150, 60, .1, .55)), .13, .28), drive=2.0)
    put('crash', room(mix(S(['car_crash-1', 'car_crash-2', 'hammer-3', 'car_crash-1', 'car_crash-2'][i], .85, [1.15, 1.2, .6, .95, 1.0][i], dec=5, dur=.7, fade=.3), S(['ground_slam-2', 'ground_slam-5', 'ground_slam-1', 'ground_slam-5', 'ground_slam-2'][i], .8, .8), S(['impact_1', 'impact_2', 'impact_3', 'impact_hard_1', 'impact_2'][i], .9, 1.05, dur=.7, fade=.4), S(f'glitch_short_{i % 3 + 1}', .28, 1, at=.03)), .2, .55), drive=2.3)
    if i < 4: put('wall', room(mix(S(['hammer-4', 'metalPot3', 'hammer-5', 'metalPot3'][i], .45, .62, dec=14), S(f'ground_slam-{i + 1}', .8, .9), S(f'impactPlate_heavy_00{i}', .8, .9)), .17, .4), drive=1.8); put('tap', mix(S('metalLatch', .8, 1.2 + .08 * i), S(f'swish_whip_{i % 3 + 1}', .2, 1.3)), pk=.6)
for i in range(3):
    w = ['A', 'B', 'C'][i]
    put('w_sword', room(mix(S(['swish_sword_1', 'knifeSlice', 'drawKnife1'][i], .8, .95), S(['drawKnife2', 'swish_sword_1', 'knifeSlice2'][i], .7, .85, at=.02), S(['hammer-3', 'hammer-5', 'clang-4'][i], .6, .7, at=.015)), .18, .4), drive=1.6)
    put('w_saw', mix(S(f'drill-{i + 1}', .9, 1.15, dur=.34, fade=.16, frm=.25), S('hammer-4', .7, .8), S(['drill-2', 'drill-3', 'drill-1'][i], .4, 1.7, dur=.24, fade=.1, frm=.3)), drive=2)
    put('w_hammer', room(mix(S(f'ground_slam-{[1, 3, 4][i]}', 1, .75), S(f'impact_hard_{i % 2 + 1}', .8, 1.1, dur=.6, fade=.35), S('hammer-5', .4, .5), S('swish_cloth_1', .35, .8)), .2, .5), drive=2)
    put('w_gat', room(mix(*[S(['gun_P_16', 'gun_P_22', 'gun_P_34', 'gun_P_16'][k], .8 - .06 * k, 1 + .04 * ((k + i) % 3), at=.062 * k, dur=.2, fade=.13) for k in range(4)], S('reload-1', .25, 1.1, at=.24, dur=.2, fade=.1)), .12, .3), drive=1.7)
    put('w_shot', room(mix(S(['gun_N_26', 'gun_N_30', 'gun_N_26'][i], 1, [1, .95, .88][i], dur=.6, fade=.4), S('ground_slam-2', .5, .8)), .14, .5), drive=1.9)
    put('w_rail', room(mix(S(f'laserLarge_00{[0, 1, 3][i]}', .8, .7), S(['gun_M_21', 'gun_M_26', 'gun_M_21'][i], .8, .8, dur=.6, fade=.4), S(f'static_burst_{i % 2 + 1}', .4, 1.3, dur=.3, fade=.25), boom(160, 38, .4, .8)), .2, .6), drive=2)
    put('w_pistol', room(mix(S('gun_C_%d' % [27, 29, 31][i], .8, 1.15, dur=.24, fade=.15), S('gun_C_%d' % [28, 27, 36][i], .75, 1.22, at=.085, dur=.3, fade=.2), S('glitch_short_1', .15, 1.5, at=.02)), .13, .35), drive=1.6)
    put('w_blast', room(mix(S(f'explosionCrunch_00{[0, 2, 3][i]}', 1, 1.05, dur=.85, fade=.5), S(f'explosion_{i % 2 + 1}', .7, 1.2, dur=.8, fade=.5), S('ground_slam-5', .5, .8)), .2, .6), drive=2.1)
    put('w_flame', mix(S(f'thrusterFire_00{i}', .9, 1.1, dur=.55, fade=.35, fi=.02), S('whoosh-4', .5, .8, dur=.5, fade=.3), S('explosionCrunch_002', .4, 1.3, dur=.3, fade=.2)), drive=1.7)
    put('w_emp', room(mix(S(f'static_burst_{i % 2 + 1}', .7, 1.2, dur=.3, fade=.2), stut(raw(f'glitch_{i + 1}'), .035, 7) * .7, S('electric-1', .7, 1.2, dur=.4, fade=.2, frm=.5 + i), S(f'laserLarge_00{i + 2}', .5, .6), boom(140, 36, .3, .7)), .12, .3), drive=1.8)
    put('thump', mix(S(f'thud_{i % 2 + 1}', .7, .8), S(f'ground_slam-{[1, 3, 4][i]}', .8, .7), S(f'impact_{i + 1}', .9, .9, dur=.7, fade=.4)), drive=2)
    put('burst', room(mix(S(f'explosionCrunch_00{[1, 3, 4][i]}', .9, .95), S(f'explosion_{i % 2 + 1}', .9, 1), S(f'car_crash-{i % 2 + 1}', .8, .85, at=.03), S('gun_N_30', .5, .7, dur=.7, fade=.5), S(f'glitch_{i + 3}', .35, .9, at=.12), S(f'chain-{i + 2}', .3, .8, at=.3)), .25, .9), drive=2.3)
    put('evade', mix(S(['swish_sword_1', 'swish_whip_1', 'swish_whip_3'][i], .8, .8), S(f'glitch_short_{i + 1}', .5, 1.2, at=.04), S(f'swipe_{i + 1}', .5, .8)), pk=.65)
    put('flip', mix(S(f'swipe_{i + 1}', .8, .9), S('metalLatch', .5, 1.1, at=.07), S(f'glitch_short_{i + 1}', .16, 1.5)), pk=.6)
    put('latch', room(mix(S(['reload-2', 'reload-4', 'unlock-3'][i], .9, .8, dur=.6, fade=.3), S(f'ground_slam-{i + 1}', .7, .8, at=.08), S(f'static_burst_2', .2, 1.4, at=.1, dur=.2, fade=.15)), .2, .5), drive=1.8)
    put('glitch', mix(crush(S(f'glitch_{i + 1}', .7, 1)), S(f'static_burst_{i % 2 + 1}', .4, 1, dur=.35, fade=.25), stut(raw(f'glitch_short_{i + 1}'), .028, 6) * .5), pk=.7, drive=1.5)
put('shield', room(mix(S('forceField_001', .7, .6, dur=.7, fade=.4), S('static_burst_1', .5, 1.1, dur=.35, fade=.3), S('ground_slam-1', .7, .8), S('electric-1', .4, 1, dur=.4, fade=.3, frm=1)), .2, .6), drive=1.6, pk=.8)
put('launch', room(mix(S('reload-2', .7, 1, dur=.4, fade=.1), S('drill-1', .6, 1.3, at=.14, dur=.4, fade=.12, fi=.15), S('gun_N_26', .8, .8, at=.42, dur=.7, fade=.5), S('thrusterFire_003', .7, 1, at=.42, dur=.8, fade=.6), S('ground_slam-5', .7, .7, at=.42)), .2, .6), drive=2)
put('rail', room(mix(S('drawKnife2', .8, .6), S('drill-3', .5, 1.6, dur=.55, fade=.3, fi=.1), S('thrusterFire_002', .5, 1.4, dur=.6, fade=.4), S('electric-1', .5, 1.1, dur=.5, fade=.3, frm=2)), .15, .4), drive=1.7, pk=.8)
put('boost', mix(S('thrusterFire_000', .9, 1.2, dur=.6, fade=.4), S('explosionCrunch_000', .5, 1.2), S('whoosh-4', .5, .8, dur=.6, fade=.3)), drive=1.8, pk=.85)
put('ex', room(mix(S('warp', .5, 1.4, dur=.4, fade=.05, fi=.3), stut(raw('glitch_4'), .05, 6) * .6, S('gun_M_26', .8, .65, at=.38, dur=1, fade=.7), S('hit_cinematic_1', 1, 1.1, at=.38, dur=1.6, fade=1), S('explosionCrunch_002', .8, .8, at=.38), S('swish_sword_1', .7, .6, at=.3), S('static_burst_2', .35, .8, at=.42, dur=.6, fade=.5)), .25, .9), drive=2.2)
put('revive', room(mix(S('glitch_stutter_2', .7, .8), S('electric-1', .6, 1, dur=.8, fade=.3, fi=.3, frm=2.5), S('power_up', .4, .6, dur=1, fade=.3, hp=200), S('ground_slam-1', 1, .7, at=.85), S('impact_hard_1', .9, .9, at=.85, dur=1, fade=.6)), .25, .9), drive=1.9, pk=.85)
put('gate', room(mix(S('downlifter_1' if os.path.exists(f'{SRC}/downlifter_1.wav') else 'power_down', .5, 1, dur=.9, fade=.2), S('static_burst_1', .4, .7), S('explosion_2', 1, .8, at=.35, dur=1.6, fade=1), S('car_crash-1', .7, .7, at=.35), S('glitch_5', .5, .7, at=.1)), .3, 1), drive=2.1)
for k, r in enumerate((.85, .95, 1.08)): put('beat', room(mix(S('impact_hard_2', 1, r, dur=.8, fade=.5), S('hammer-4', .6, .7 * r), S('ground_slam-2', .8, .85 * r), S(f'glitch_short_{k + 1}', .3, r)), .18, .5), drive=2.1)
put('bell', room(mix(S('impact_hard_1', 1, 1, dur=.9, fade=.6), S('car_crash-2', .5, .8, dur=.6, fade=.4), S('glitch_stutter_1', .5, .85), S('static_burst_2', .25, 1, dur=.4, fade=.3)), .22, .7), drive=2, pk=.85)
put('spin', room(mix(S('hit_cinematic_2', 1, 1.05, dur=2, fade=1.2), S('gun_N_30', .7, .7, dur=1, fade=.7), S('explosionCrunch_003', .8, .9), S('thrusterFire_004', .6, .9, dur=1.2, fade=.8), S('swish_sword_1', .6, .7), S('car_crash-1', .5, .9)), .25, 1), drive=2.3)
put('attach', mix(S('reload-3', .8, .9), S('metalLatch', .8, .8), S('impactPlate_light_001', .5, .7, dec=20)), pk=.65, drive=1.5)
put('tick', mix(S('metalLatch', .8, 1.4), S('glitch_short_3', .2, 1.8, dur=.05, fade=.03)), pk=.45)
put('reveal', room(mix(S('swish_sword_1', .7, .8), S('reload-4', .6, .8, at=.05), S('ground_slam-5', .8, .8, at=.1), S('impact_2', .8, 1, at=.1, dur=.8, fade=.5), S('glitch_short_2', .3, 1, at=.14)), .22, .7), drive=1.9, pk=.85)
put('win', room(mix(*[mix(S('impact_hard_1', .8, r, at=t, dur=.6, fade=.4), S('hammer-4', .5, .7 * r, at=t), S('ground_slam-2', .6, .8, at=t)) for t, r in ((0, .85), (.2, .95), (.4, 1.05))], S('hit_cinematic_1', 1, 1, at=.64, dur=2, fade=1.3), S('explosionCrunch_001', .8, .9, at=.64), S('gun_M_21', .6, .8, at=.64, dur=1, fade=.7), S('swish_sword_1', .7, .7, at=.54)), .25, 1), drive=2.1)
put('lose', room(mix(S('power_down', .5, .7, hp=120), S('glitch_stutter_2', .5, .6), S('static_burst_1', .3, .6), S('impact_3', 1, .7, at=.7, dur=1.4, fade=.9), S('car_crash-2', .6, .6, at=.7)), .28, 1), drive=1.8, pk=.85)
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
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/sfx.pcm', '-c:a', 'libmp3lame', '-b:a', '64k', f'{root}/art/audio/sfx.mp3'], check=True)
open(f'{root}/js/sfxmap.js', 'w').write('// made by tools/music/sfx.py: where each sound sits in art/audio/sfx.mp3, in seconds after the marker click [start, length]\nconst SFX_MAP = ' + json.dumps(M, separators=(',', ':')) + ';\nconst SFX_HASH = "' + __import__('hashlib').md5(open(f'{root}/art/audio/sfx.mp3', 'rb').read()).hexdigest()[:8] + '";\n'); print(round(len(x) / SR, 1), 's', os.path.getsize(f'{root}/art/audio/sfx.mp3') // 1024, 'KB', {k: len(v) for k, v in M.items()})
