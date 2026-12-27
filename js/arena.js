// v0.84 arena: 100 house teams that keep the ladder alive while there are few players. Every one is always the same person: name, team, strength and score come from its number.
// The lower the score the weaker the parts and the slower the reactions, so a new player with white parts can win at the start.
window.makeArena = E => {
  const NAMES = `小魚乾|阿哲0915|豆漿不加糖|睡不飽|Kevin_L|貓奴一號|wei87|雞排加辣|小安安|今天也想請假|Mia|阿嘉|冰美式|roger520|橘子皮|慢慢來|joanne_c|大頭菜|週五快到|阿德的店|nana77|海苔飯捲|Yuki醬|不吃香菜|小豬快跑|tommy0423|半糖去冰|阿寶媽|路過的風|Leo爸|柴犬阿福|珍奶續命|sharon|打工仔小陳|月月|鹹酥雞|hank1101|早八好累|芒果冰|小布|老王隔壁|Ivy|轉一下就好|糯米糰|jason_wu|晚安地球|阿倫|巧克力控|vivi_88|小胖丁|蛋餅要酥|Ken|不想上班|花椰菜|oscar929|小雨|阿姨我不想努力|Tina|滷肉飯大碗|北極熊過熱|allen_h|兔兔|下班再說|QQ軟糖|阿凱仔|emma0607|地瓜球|樹懶本人|Ryan|三分鐘熱度|小葵|泡麵加蛋|阿翰|ccc_1998|懶得取名|Zoe|香蕉船|手殘玩家|阿信哥|peggy|一杯烏龍|小熊餅乾|Eric07|散步的貓|沒電了|阿美早餐店|cola不加冰|妞妞|陳小明本人|luna|吃飽再打|阿杰|黑糖饅頭|Andy_T|夜貓族|小草|bella03|明天再減肥|阿勇|水餃二十顆`.split('|');
  const rng = n => { let a = (n + 1) * 2654435761 >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const C = Object.keys(E.CLASSES).filter(k => !E.CLASSES[k].hidden && !E.CLASSES[k].boss), COMMON = E.BASIC, W = Object.keys(E.WEAPONS), A = Object.keys(E.ARMORS);
  const day = Math.floor((Date.now() + 288e5) / 864e5);
  const bots = NAMES.map((name, i) => { const r = rng(i), take = (L, u) => { let v; do v = L[Math.floor(r() * L.length)]; while (u.has(v)); u.add(v); return v; }, q = Math.pow(r(), 1.9), c = new Set(), w = new Set(), a = new Set(), s = Math.round(790 + q * 770 + 16 * Math.sin(day * (0.35 + r() * 0.4) + i));
    const lv = () => Math.max(-0.3, Math.min(0.6, q * 0.78 - 0.24 + (r() - 0.5) * 0.1));
    const team = [0, 1, 2].map(() => ({ c: take(r() < 0.65 - q * 0.5 ? COMMON : C, c), w: take(W, w), a: take(A, a), bc: lv(), bw: lv(), ba: lv() })); return { id: 'b' + i, name, s, team, k: 0.3 + 0.54 * q }; });
  const TIERS = [[0, '銅', '#e0a070', 500, 'white'], [1100, '銀', '#dfe8f5', 1000, 'white'], [1250, '金', '#fcee0a', 2000, 'purple'], [1400, '鑽石', '#7fdfff', 3500, 'purple'], [1600, '傳說', '#ff8fdc', 6000, 'purple']];
  const tier = s => TIERS.filter(t => s >= t[0]).pop(), next = s => TIERS.find(t => t[0] > s);
  // what a win gives and a loss costs: beating a stronger team pays more, losing costs about half
  const odds = (me, foe) => { const e = 1 / (1 + Math.pow(10, (foe - me) / 400)); return { win: Math.max(8, Math.round(44 * (1 - e))), loss: Math.max(4, Math.round(22 * e)) }; };
  const power = t => Math.max(0, Math.round(t.reduce((n, b) => n + b.bc + b.bw + b.ba, 0) / 9 * 100));
  function foes(s, real, skip) { const out = [], used = new Set(skip), pick = (L, at) => { const v = L.filter(x => !used.has(x.id)).map(x => [Math.abs(x.s - at) + Math.random() * 45, x]).sort((p, q) => p[0] - q[0])[0]; if (v) { used.add(v[1].id); out.push(v[1]); } };
    const near = real.filter(x => Math.abs(x.s - s) < 250), at = [s - 55, s, s + 65]; for (let i = 0; i < 3; i++) pick(near.some(x => !used.has(x.id)) && (i !== 0 || near.length > 4) ? near : bots, at[i]); return out.sort((p, q) => p.s - q.s); }
  return { bots, tier, next, odds, power, foes, TIERS };
};
