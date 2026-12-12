const ITEMS = [
  {id:'wand',       name:'見習いの杖',     desc:'クリックごとの魔力 +1', base:15,   type:'click', amount:1},
  {id:'apprentice', name:'見習い魔法使い', desc:'毎秒 +1',   base:30,   type:'auto', amount:1},
  {id:'book',       name:'古い魔導書',     desc:'毎秒 +5',   base:200,  type:'auto', amount:5},
  {id:'crystal',    name:'水晶球',         desc:'毎秒 +25',  base:1500, type:'auto', amount:25},
  {id:'tower',      name:'魔法の塔',       desc:'毎秒 +120', base:9000, type:'auto', amount:120},
  {id:'summon',     name:'召喚の祭壇',     desc:'毎秒 +600',            base:50000,    type:'auto',  amount:600},
  {id:'sage',       name:'賢者の杖',       desc:'クリックごとの魔力 +100', base:100000,   type:'click', amount:100},
  {id:'library',    name:'浮遊図書館',     desc:'毎秒 +3,500',          base:300000,   type:'auto',  amount:3500},
  {id:'dragon',     name:'竜の心臓',       desc:'毎秒 +2万',            base:2000000,  type:'auto',  amount:20000},
  {id:'worldtree',  name:'世界樹',         desc:'毎秒 +12万',           base:15000000, type:'auto',  amount:120000},
];
const KEY = 'magic-clicker-v1';
const SPELLS = [
  {id:'focus',   name:'集中', desc:'クリック2倍',   pat:['ᚠ','ᚠ','ᚨ'], need:100,  dur:20, cd:45},
  {id:'haste',   name:'加速', desc:'毎秒2倍',       pat:['ᛚ','ᚨ','ᛚ'], need:1000, dur:20, cd:60},
  {id:'alchemy', name:'錬金', desc:'魔力を生成',    pat:['ᛟ','ᚠ','ᛟ'], need:5000, dur:0,  cd:90, gain:() => perSec()*30 + clickPower()*20},
  {id:'familiar',name:'使い魔', desc:'自動で毎秒5回クリック',       pat:['ᚠ','ᛚ','ᛟ'],     need:2000,   dur:15, cd:60},
  {id:'seal',    name:'封印',   desc:'魔力を封じ、終了時に1.5倍で解放', pat:['ᛟ','ᛚ','ᚨ'],     need:8000,   dur:15, cd:90},
  {id:'warp',    name:'時渡り', desc:'他の呪文の冷却を30秒短縮',     pat:['ᚨ','ᛟ','ᛚ','ᚠ'], need:30000,  dur:0,  cd:120},
  {id:'echo',    name:'共鳴',   desc:'次の呪文を1.5倍(詠唱2秒以内)', pat:['ᚨ','ᛚ','ᛟ','ᚨ'], need:100000, dur:0,  cd:100, limit:2},
  {id:'merchant',name:'商人の契り', desc:'購入が2割引(詠唱2秒以内)', pat:['ᛟ','ᚨ','ᚠ','ᛚ'], need:300000, dur:15, cd:120, limit:2},
  {id:'blaze',   el:'fire',    name:'業火', desc:'クリック5倍',           pat:['ᚲ','ᚠ','ᚲ'],     need:0,      dur:12, cd:50},
  {id:'inferno', el:'fire',    name:'爆炎', desc:'魔力を爆ぜさせる',       pat:['ᚲ','ᚲ','ᛟ','ᚲ'], need:300000, dur:0,  cd:120, gain:() => perSec()*40 + clickPower()*250},
  {id:'frost',   el:'ice',     name:'凍結', desc:'毎秒4倍',               pat:['ᛁ','ᛚ','ᛁ'],     need:0,      dur:15, cd:60},
  {id:'prism',   el:'ice',     name:'氷晶', desc:'クリックも毎秒も2倍',   pat:['ᛁ','ᛁ','ᚨ','ᛁ'], need:300000, dur:25, cd:100},
  {id:'bolt',    el:'thunder', name:'落雷', desc:'魔力を一撃で奪う',       pat:['ᛏ','ᚠ','ᛏ'],     need:0,      dur:0,  cd:60, gain:() => perSec()*20 + clickPower()*120},
  {id:'storm',   el:'thunder', name:'雷雲', desc:'クリック4回に1回が10倍', pat:['ᛏ','ᛏ','ᛟ','ᛏ'], need:300000, dur:15, cd:90},
  {id:'ember', el:'fire', name:'熾火', desc:'連打するほどクリック増、最大5倍(詠唱2秒以内)', pat:['ᚲ','ᚨ','ᚠ','ᛚ'], need:30000, dur:20, cd:60, limit:2},
  {id:'offering', el:'fire', name:'燔祭', desc:'魔力の2割を燃やし毎秒5倍(詠唱2秒以内)', pat:['ᚲ','ᛟ','ᛚ','ᚠ'], need:150000, dur:20, cd:90, limit:2},
  {id:'stasis', el:'ice', name:'停滞', desc:'発動中の効果を10秒延長(詠唱2秒以内)', pat:['ᛁ','ᚨ','ᛟ','ᚠ'], need:30000, dur:0, cd:90, limit:2},
  {id:'glacier', el:'ice', name:'氷河', desc:'次のクリックまで蓄える、最大60秒(詠唱2秒以内)', pat:['ᛁ','ᛟ','ᚨ','ᛚ'], need:150000, dur:0, cd:90, limit:2},
  {id:'charge', el:'thunder', name:'蓄電', desc:'10秒のクリックを溜め3倍で放電(詠唱2秒以内)', pat:['ᛏ','ᛚ','ᚨ','ᛟ'], need:30000, dur:10, cd:75, limit:2},
  {id:'dice', el:'thunder', name:'天の賽', desc:'2割で大当たり(詠唱2秒以内)', pat:['ᛏ','ᚨ','ᛚ','ᚠ'], need:150000, dur:0, cd:90, limit:2, gain:() => (lucky = Math.random() < 0.2) ? perSec()*150 + clickPower()*600 : perSec()*5 + clickPower()*20},
  // 光: 長く効く恵みと安定
  {id:'halo',     el:'light', name:'聖光', desc:'クリックも毎秒も1.5倍(長く続く)', pat:['ᛊ','ᚠ','ᛊ'], need:0, dur:40, cd:70},
  {id:'grace',    el:'light', name:'恩寵', desc:'購入が3割引', pat:['ᛊ','ᛚ','ᚨ','ᛊ'], need:50000, dur:20, cd:90},
  {id:'dawn',     el:'light', name:'暁光', desc:'他の呪文の冷却を15秒短縮し、魔力を生む', pat:['ᛊ','ᛟ','ᚠ','ᛚ'], need:300000, dur:0, cd:75, gain:() => perSec()*15 + clickPower()*30},
  {id:'radiance', el:'light', name:'聖輝', desc:'クリックのたびに毎秒の半分を得る', pat:['ᛊ','ᚨ','ᛟ','ᛚ','ᛊ'], need:2000000, dur:15, cd:90, limit:3},
  // 闇: 代償と引き換えの力
  {id:'pact',     el:'dark', name:'契約', desc:'魔力の1割を捧げ、クリック6倍', pat:['ᚾ','ᚠ','ᚾ'], need:0, dur:20, cd:60},
  {id:'eclipse',  el:'dark', name:'蝕', desc:'毎秒4倍、ただしクリックは半減', pat:['ᚾ','ᛚ','ᚨ','ᚾ'], need:50000, dur:20, cd:80},
  {id:'tithe',    el:'dark', name:'供物', desc:'魔力の3割を捧げ、2.2倍にして返す', pat:['ᚾ','ᛟ','ᚠ','ᛚ'], need:300000, dur:0, cd:90, limit:2, gain:() => lost*2.2},
  {id:'umbra',    el:'dark', name:'影', desc:'自動で毎秒12回クリック', pat:['ᚾ','ᚨ','ᛟ','ᛚ','ᚾ'], need:2000000, dur:15, cd:90, limit:3},
  // 神秘: 詠唱が非常に長く、制限時間も厳しい。途中で崩れると魔力を失う
  {id:'veil',   el:'mystic', name:'星幕', desc:'クリックも毎秒も6倍', pat:['ᛜ','ᚠ','ᛚ','ᛜ','ᚨ','ᛟ'], need:0, dur:20, cd:90, limit:3.5},
  {id:'surge',  el:'mystic', name:'奔流', desc:'魔力が奔流となって溢れ出す', pat:['ᛜ','ᚠ','ᛚ','ᛜ','ᛟ','ᚨ','ᛚ'], need:50000, dur:0, cd:120, limit:4, gain:() => perSec()*300 + clickPower()*1500},
  {id:'oracle', el:'mystic', name:'神託', desc:'毎秒15倍', pat:['ᛜ','ᛚ','ᛟ','ᛜ','ᚨ','ᚠ','ᛜ'], need:300000, dur:12, cd:120, limit:4},
  {id:'rift',   el:'mystic', name:'次元の裂け目', desc:'他の呪文の冷却をすべて解き、効果中の呪文を15秒延長', pat:['ᛜ','ᛟ','ᚨ','ᛜ','ᛚ','ᚠ','ᛟ','ᛜ'], need:1000000, dur:0, cd:150, limit:4.5},
];
const state = {mana:0, total:0, owned:{}, spells:{}, grow:0, clicks:0, el:null, sealed:0, echo:false, ember:0, lastClick:0, charge:0, glacier:0, glacierBoost:1};
let lucky = false, lost = 0;
const ENG = {
  amp:    {n:'増幅', d:'効果量+30% / ルーン+1(ᛟ)', base:5000,  rune:'ᛟ'},
  long:   {n:'持続', d:'効果時間+50% / 冷却+30%',    base:8000},
  pin:    {n:'集束', d:'効果量+60% / 制限時間が短縮', base:20000},
  swift:  {n:'迅速', d:'冷却−30% / ルーン+1(ᛚ)',    every:50,  rune:'ᛚ'},
  rebound:{n:'反響', d:'2割で効果2倍 / 冷却+50%',     every:200},
};
state.eng = {amp:0, long:0, pin:0}; state.on = {}; state.casts = 0; state.reborn = 0;
const marks = sp => state.on[sp.id] || [];
const patOf = (sp, m = marks(sp)) => [...sp.pat, ...Object.keys(ENG).filter(k => m.includes(k) && ENG[k].rune).map(k => ENG[k].rune)];
const limitOf = sp => marks(sp).includes('pin') ? (sp.limit ? sp.limit - 0.5 : 3) : sp.limit;
const owned = k => ENG[k].every ? Math.floor(state.casts / ENG[k].every) : state.eng[k];
const used = k => SPELLS.filter(sp => marks(sp).includes(k)).length;
const price = k => ENG[k].base * Math.pow(3, state.eng[k]);
// 詠唱が別の呪文とぶつかる(途中で先に発動する)かを調べる
const clash = (sp, m) => { const a = patOf(sp, m).join(''); return SPELLS.find(o => { const b = patOf(o).join(''); return o !== sp && (!o.el || !sp.el || o.el === sp.el) && (a.startsWith(b) || b.startsWith(a)); }); };
ITEMS.forEach(i => state.owned[i.id] = 0);
SPELLS.forEach(sp => state.spells[sp.id] = {cd:0, fx:0});
const active = id => state.spells[id].fx > Date.now();
const pw = id => state.spells[id].pw || 1;
const mul = (id, base) => active(id) ? 1 + (base - 1)*pw(id) : 1;
// 魔法陣の成長: 刻むたびに環が増え、全ての魔力が増える
const GROW_RATE = 0.2;
const growMult = () => 1 + state.grow * GROW_RATE;
const AWAKEN = 10000;
const REBIRTH = 2e8;
const REBIRTH2 = 5e9;   // 光・闇から「神秘」へ
const ELS = {
  light:{re:true, n:'光', rune:'ᛊ', c:'#f6efd2', t:'聖輝', d:'陣と外枠に光芒が広がる。<br>安定と恵みの属性。<br><br>聖光 ― 長く続く1.5倍<br>恩寵 ― 購入が3割引<br>暁光 ― 冷却を縮めて魔力を生む<br>聖輝 ― クリックが毎秒を呼ぶ'},
  dark: {re:true, n:'闇', rune:'ᚾ', c:'#a983e0', t:'宵闇', d:'陣と外枠に月と五芒が浮かぶ。<br>代償と引き換えの属性。<br><br>契約 ― 魔力を捧げ、クリック6倍<br>蝕 ― 毎秒4倍、クリック半減<br>供物 ― 捧げた魔力が2.2倍で返る<br>影 ― 自動で毎秒12回クリック'},
  fire:{n:'炎', rune:'ᚲ', c:'#e0794c', t:'紅蓮', d:'陣も外枠も炎の尖りに変わる。<br>淡い緋色のオーラが揺らめく。<br><br>業火 ― クリックを5倍<br>爆炎 ― 一撃で大量の魔力<br>熾火 ― 連打で威力上昇<br>燔祭 ― 魔力を燃やし毎秒5倍'},
  ice:{n:'氷', rune:'ᛁ', c:'#7cc0e0', t:'氷晶', d:'陣も外枠も氷の六角に変わる。<br>淡い青のオーラが静かに息づく。<br><br>凍結 ― 毎秒を4倍<br>氷晶 ― クリックも毎秒も2倍<br>停滞 ― 効果を延長<br>氷河 ― 待つほど大きな魔力'},
  thunder:{n:'雷', rune:'ᛏ', c:'#e3cf5a', t:'雷鳴', d:'陣も外枠も稲妻の鋸歯に変わる。<br>淡い黄のオーラが時折瞬く。<br><br>落雷 ― 一撃で魔力を奪う<br>雷雲 ― クリック4回に1回が10倍<br>蓄電 ― 溜めて一気に放電<br>天の賽 ― 運任せの大当たり'},
};
ELS.mystic = {my:true, n:'神秘', rune:'ᛜ', c:'#6fd1b0', t:'星界', d:'陣も外枠も重なる星形に変わる。<br>淡い翠のオーラが脈打つ。<br><br>星幕 ― クリックも毎秒も6倍<br>奔流 ― 魔力が奔流となって溢れる<br>神託 ― 毎秒を15倍<br>次元の裂け目 ― 全ての冷却を解く<br><br>詠唱は6〜8文字と長く、制限時間も短い。<br>途中で崩れると、魔力の3%を失う。'};
const RUNES_ALL = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
const A = a => a*Math.PI/180;
const xy = (r, a) => (150 + r*Math.sin(A(a))).toFixed(1) + ',' + (150 - r*Math.cos(A(a))).toFixed(1);
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const star = (n, k, r, o=0) => { const g = gcd(n, k), m = n/g; let t = ''; for(let q = 0; q < g; q++){ const p = []; for(let j = 0; j < m; j++) p.push(xy(r, o + ((q + j*k) % n)*360/n)); t += '<polygon points="' + p.join(' ') + '"/>'; } return t; };
const ring = (r, x='') => '<circle cx="150" cy="150" r="' + r + '" ' + x + '/>';
const nodes = (n, r, rr, o=0, f='#101114') => [...Array(n)].map((_, k) => { const [x, y] = xy(r, o + k*360/n).split(','); return '<circle cx="' + x + '" cy="' + y + '" r="' + rr + '" fill="' + f + '"/>' + (k % 3 === 0 ? '<circle cx="' + x + '" cy="' + y + '" r="' + (rr*.45).toFixed(1) + '" fill="#e4dfd5" stroke="none"/>' : ''); }).join('');
const ticks = (n, r1, r2, o=0) => '<path d="' + [...Array(n)].map((_, k) => { const a = o + k*360/n; return 'M' + xy(r1, a) + 'L' + xy(r2, a); }).join('') + '"/>';
const arcs = (n, r, sp, o=0, w=2) => '<path stroke-width="' + w + '" d="' + [...Array(n)].map((_, k) => { const a = o + k*360/n; return 'M' + xy(r, a) + 'A' + r + ' ' + r + ' 0 0 1 ' + xy(r, a + sp); }).join('') + '"/>';
const runes = (n, r, sz, s=0) => [...Array(n)].map((_, k) => '<text x="150" y="' + (150 - r + sz*.35).toFixed(1) + '" transform="rotate(' + (k*360/n).toFixed(1) + ' 150 150)" text-anchor="middle" font-size="' + sz + '" font-family="\'Noto Sans Runic\',serif" fill="#b79c62" stroke="none">' + RUNES_ALL[(k*3 + s) % RUNES_ALL.length] + '</text>').join('');
const zig = (n, r, amp, o=0) => '<polygon points="' + [...Array(2*n)].map((_, k) => xy(r + (k % 2 ? -amp : amp), o + k*180/n)).join(' ') + '"/>';
const at = (r, a, d, s=1, rot=a) => '<path transform="translate(' + xy(r, a).replace(',', ' ') + ') rotate(' + rot.toFixed(1) + ') scale(' + s + ')" d="' + d + '"/>';
const ringOf = (n, r, d, s=1, o=0, fl=0) => [...Array(n)].map((_, k) => at(r, o + k*360/n, d, s, o + k*360/n + (fl ? 180 : 0))).join('');
const FLAME = 'M0 0C-4-2-5-7-1.5-10C-1.5-7 0-6 1-5C1.5-8 .5-12 0-16C4-12 6-6 4-2.5C3-1 1.5 0 0 0Z';
const SPIKE = 'M-2.5 0L0-11 2.5 0Z', SHARD = 'M0 0L-3-6 0-16 3-6Z M0-3V-12', BOLT = 'M0 0L-3-5 2-7-2-12 1-16', SPARK = 'M0-6Q.8-.8 6 0Q.8 .8 0 6Q-.8 .8-6 0Q-.8-.8 0-6Z';
const flake = (r, a, L) => [0,1,2,3,4,5].map(k => '<path transform="translate(' + xy(r, a).replace(',', ' ') + ') rotate(' + (a + k*60) + ')" d="M0 0V-' + L + 'M0-' + (L*.5) + 'L-' + (L*.3) + '-' + (L*.78) + 'M0-' + (L*.5) + 'L' + (L*.3) + '-' + (L*.78) + '"/>').join('');
const dots = [...Array(8)].map((_, k) => { const [x, y] = xy(140, 22.5 + k*45).split(','); return '<circle cx="' + x + '" cy="' + y + '" r="1.8" fill="#b79c62" stroke="none"/>'; }).join('');

// 外枠: すっきりした輪を間隔を空けて広げる。枠の間の層は、購入に応じて自然に紋様が浮かぶ
const FR = [146, 180, 214, 248, 282, 316];
const FRAME_COST = [500, 3000, 15000, 80000, 400000];
const FRAME_NAMES = ['第一の外枠', '第二の外枠', '第三の外枠', '第四の外枠', '第五の外枠'];
// 外枠は段ごとに別の大きな図形にする(頂点の円も半径r以内に収める)
const poly = (n, r, o=0, x='') => '<polygon points="' + [...Array(n)].map((_, k) => xy(r, o + k*360/n)).join(' ') + '" ' + x + '/>';
const orbs = (n, r, s, o=0) => [...Array(n)].map((_, k) => { const [x, y] = xy(r, o + k*360/n).split(','); return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + s + '" fill="#101114"/><circle r="' + (s*.5).toFixed(1) + '"/></g>'; }).join('');
const wings = (n, r1, r2, w, o=0) => [...Array(n)].map((_, k) => { const a = o + k*360/n; return '<path d="M' + xy(r1, a-w) + 'L' + xy(r2, a) + 'L' + xy(r1, a+w) + '"/>'; }).join('');
// 属性ごとの外枠。無=基本 / 炎=王冠の尖り / 氷=六角 / 雷=鋸歯と四角
const FRAME_ART = {
  light: [
    ring(166) + wings(16, 166, 180, 4),
    ring(196) + wings(8, 196, 214, 6),
    ring(222) + wings(16, 228, 248, 4, 11.25),
    ring(250) + wings(8, 250, 282, 5),
    ring(278) + wings(24, 278, 316, 3),
  ],
  dark: [
    ring(170) + orbs(8, 166, 9, 22.5),
    poly(5, 214) + poly(5, 214, 36),
    poly(7, 248) + ring(228),
    ring(246) + poly(5, 282) + poly(5, 282, 36),
    ring(290) + ring(316) + orbs(8, 302, 14),
  ],
  none: [
    ring(166) + orbs(4, 166, 14),
    poly(4, 214) + poly(4, 214, 45),
    poly(8, 228, 22.5) + ring(222) + orbs(4, 228, 18, 45),
    ring(248) + wings(4, 248, 282, 17, 45) + poly(4, 282),
    poly(4, 302) + poly(4, 302, 45) + ring(278) + orbs(4, 302, 14),
  ],
  fire: [
    ring(158) + wings(8, 158, 180, 10),
    ring(190) + wings(8, 190, 214, 10, 22.5),
    poly(4, 248, 22.5) + poly(4, 248, 67.5),
    ring(250) + wings(8, 250, 282, 9),
    ring(270) + ring(278) + wings(8, 278, 316, 11, 22.5),
  ],
  ice: [
    poly(6, 180) + poly(6, 172, 30),
    poly(6, 214) + poly(6, 214, 30),
    poly(6, 234) + ring(222) + orbs(6, 234, 14),
    ring(244) + poly(6, 282) + wings(6, 250, 282, 12, 30),
    poly(6, 302) + poly(6, 302, 30) + orbs(6, 302, 14),
  ],
  mystic: [
    ring(166) + poly(5, 180) + poly(5, 180, 36),
    ring(200) + poly(7, 214) + poly(7, 214, 360/14),
    ring(226) + poly(8, 248) + poly(8, 248, 22.5),
    ring(262) + poly(9, 282) + poly(9, 282, 20),
    ring(298) + poly(12, 316) + poly(12, 316, 15),
  ],
  thunder: [
    zig(16, 171, 8),
    zig(8, 202, 12) + poly(4, 214, 45),
    poly(4, 248) + poly(4, 248, 45) + zig(16, 222, 8),
    zig(20, 264, 12) + wings(4, 250, 282, 12, 45),
    poly(4, 316) + zig(24, 290, 14) + poly(4, 316, 45),
  ],
};
const frameSvg = (el, i) => '<g class="k4" stroke-width="1.8">' + FRAME_ART[el || 'none'][i] + '</g>';
const GROW = FRAME_NAMES.map((name, i) => ({name, cost:FRAME_COST[i], r:FR[i+1],
  ...{cls:'', st:''},
  svg:frameSvg(null, i)}));
const VH = FR.map(r => r + 12);

// 紋様は「アイテムの所持数」に応じて自然に浮かぶ。層(b)ごとに分散させ、中央は空けておく
const TH = {wand:[1,5,10,20,35,50], apprentice:[1,5,10,20,30,45], book:[1,5,10,18,28,40], crystal:[1,5,10,15,25,35], tower:[1,3,6,10,15,25]};
const IDS = ITEMS.map(i => i.id);
const tr = (k, t) => { const it = IDS[k % 5]; return {it, n:TH[it][Math.min(5, t)]}; };
const spn = (s, rev) => ({cls:' spin' + (rev ? ' rev' : ''), st:'animation-duration:' + s + 's'});
const NO = {cls:'', st:''};
const BASE0 = [
  {b:0, ...tr(0,0), ...NO,           svg:dots},
  {b:0, ...tr(0,1), ...NO,           svg:ticks(60, 142, 146)},
  {b:0, ...tr(1,0), ...spn(140,1),   svg:star(8, 1, 108, 22.5)},
  {b:0, ...tr(1,1), ...spn(140,1),   svg:nodes(8, 108, 5, 22.5)},
  {b:0, ...tr(2,0), ...NO,           svg:ring(86, 'stroke-dasharray="2 5"')},
  {b:0, ...tr(2,1), ...NO,           svg:ticks(48, 64, 69)},
  {b:0, ...tr(3,0), ...spn(140,1),   svg:ticks(8, 64, 108, 22.5)},
  {b:0, ...tr(3,1), ...spn(60,0),    svg:arcs(3, 136.5, 50, 0, 3.6)},
  {b:0, ...tr(4,0), ...NO,           svg:ring(22)},
  {b:0, ...tr(4,1), ...spn(100,0),   svg:star(4, 1, 64)},
];
function bandDecor(b){
  const ri = FR[b-1], ro = FR[b], rm = (ri + ro)/2;
  const d = (k, t, x) => ({b, ...tr(b + k, b - 1 + t), ...x});
  return [
    d(0, 0, {...NO,                       svg:ring(ro - 8, 'opacity=".45"')}),
    d(1, 1, {...NO,                     svg:ring(ri + 7)}),
    d(2, 1, {...NO,                     svg:ticks(4 + 2*(b % 3), ri + 8, ro - 8, 22.5)}),
    d(3, 2, {...spn(150, b % 2),        svg:runes(6 + b, rm, 17, b)}),
  ];
}
const DECOR = [...BASE0, ...[1,2,3,4,5].flatMap(bandDecor)];
// 属性ごとの紋様: 細かな粒は使わず、各層に大きな図形を対称に置く
const shape = d => '<path d="' + d + '" style="fill:var(--el);fill-opacity:.13"/>';
const each = (n, o, f) => [...Array(n)].map((_, k) => f(o + k*360/n)).join('');
// 氷の結晶刃
const blade = (n, r1, r2, w, o=0) => each(n, o, a => { const m = r1 + (r2-r1)*.35; return shape('M' + xy(r1, a) + 'L' + xy(m, a-w) + 'L' + xy(r2, a) + 'L' + xy(m, a+w) + 'Z') + '<path d="M' + xy(r1, a) + 'L' + xy(r2, a) + '"/>'; });
// 王冠のように尖る炎(直線のみ)
const flame = (n, r1, r2, w, o=0) => each(n, o, a => { const p = (t, q) => xy(r1 + (r2-r1)*t, a + w*q); return shape('M' + [p(0,-1), p(.66,-.7), p(.34,-.3), p(1,0), p(.34,.3), p(.66,.7), p(0,1)].join('L') + 'Z'); });
// 稲妻
const bolt = (n, r1, r2, w, o=0) => each(n, o, a => { const p = (t, q) => xy(r1 + (r2-r1)*t, a + w*q); return shape('M' + [p(0,-.5), p(.56,-1), p(.5,-.1), p(1,.9), p(.4,.8), p(.46,0), p(0,.2)].join('L') + 'Z'); });
const moons = (n, r, sc, o=0) => each(n, o, a => '<path transform="translate(' + xy(r, a).replace(',', ' ') + ') rotate(' + a + ') scale(' + sc + ')" d="M0-16A16 16 0 1 1 0 16A20 20 0 0 0 0-16Z" style="fill:var(--el);fill-opacity:.13"/>');
const gem = (n, r1, r2, w, o=0) => each(n, o, a => { const m = (r1 + r2)/2; return shape('M' + [xy(r1, a), xy(m, a-w), xy(r2, a), xy(m, a+w)].join('L') + 'Z'); });
const EL_ART = {
  mystic: [
    ring(104) + star(7, 2, 34),
    gem(8, 148, 178, 8, 22.5),
    ring(197) + poly(6, 204),
    gem(4, 214, 248, 12),
    ring(262) + star(8, 2, 266, 22.5),
    gem(7, 250, 300, 8, 360/14),
  ],
  light: [
    ring(104) + ring(112) + poly(4, 34) + poly(4, 34, 45),
    blade(8, 146, 180, 3, 22.5),
    ring(197) + ring(204),
    blade(8, 212, 248, 3),
    ring(262),
    blade(16, 250, 318, 2),
  ],
  dark: [
    ring(104) + ring(112) + poly(5, 34, 36),
    moons(4, 163, .9, 45),
    ring(190) + ring(204),
    moons(4, 231, .9),
    poly(5, 266) + poly(5, 266, 36),
    moons(8, 284, 1.7, 22.5),
  ],
  fire: [
    ring(104) + ring(112) + poly(3, 34),
    flame(8, 147, 178, 9),
    ring(197),
    flame(4, 214, 248, 11),
    ring(262),
    flame(8, 250, 318, 8, 22.5),
  ],
  ice: [
    ring(104) + ring(112) + poly(6, 34),
    blade(6, 146, 180, 6),
    poly(6, 204),
    blade(6, 212, 248, 6, 30),
    poly(6, 266, 30),
    blade(6, 250, 318, 5),
  ],
  thunder: [
    ring(104) + ring(112) + poly(4, 34),
    bolt(4, 147, 179, 11, 45),
    zig(8, 198, 10),
    bolt(4, 213, 248, 9),
    ring(262),
    bolt(4, 249, 320, 10, 45),
  ],
};
const elDecor = (el, b) => ({b, ...tr(b + 2, Math.max(0, b - 2)), ...NO, svg:EL_ART[el][b]});
const EL_DECOR = {};
Object.keys(ELS).forEach(k => EL_DECOR[k] = [0,1,2,3,4,5].map(b => elDecor(k, b)));

const $ = id => document.getElementById(id);
const fmtP = n => n >= 10 ? fmt(n) : String(Math.round(n*10)/10);
const fmt = n => { n = Math.floor(n); if(n >= 1e12) return (n/1e12).toFixed(2) + '兆'; if(n >= 1e8) return (n/1e8).toFixed(2) + '億'; if(n >= 1e6) return Math.floor(n/1e4).toLocaleString('ja-JP') + '万'; return n.toLocaleString('ja-JP'); };
const cost = (i, k = 0) => Math.ceil(i.base * Math.pow(1.15, state.owned[i.id] + k) * (active('merchant') ? 1 - 0.2*pw('merchant') : 1) * (active('grace') ? 1 - 0.3*pw('grace') : 1));
const clickPower = () => (1 + ITEMS.filter(i => i.type==='click').reduce((s,i)=>s+i.amount*state.owned[i.id],0)) * mul('focus', 2) * mul('blaze', 5) * mul('prism', 2) * mul('veil', 6) * mul('halo', 1.5) * mul('pact', 6) * mul('eclipse', 0.5) * (active('ember') ? 1 + state.ember*0.1*pw('ember') : 1) * growMult();
const perSec = () => ITEMS.filter(i => i.type==='auto').reduce((s,i)=>s+i.amount*state.owned[i.id],0) * mul('haste', 2) * mul('frost', 4) * mul('prism', 2) * mul('veil', 6) * mul('oracle', 15) * mul('halo', 1.5) * mul('eclipse', 4) * mul('offering', 5) * growMult();
// 段階解放: 最初のアイテムは常に表示。以降は累計魔力が価格の70%に達したら現れる(一度現れたら消えない)
const isVisible = (i, idx) => idx === 0 || state.owned[i.id] > 0 || state.total >= i.base * 0.7;

function earn(v, sealed = active('seal')){ if(sealed) state.sealed += v; else { state.mana += v; state.total += v; } }
function releaseSeal(){
  if(!state.sealed || active('seal')) return;
  const g = Math.round(state.sealed * (1 + 0.5*pw('seal'))); state.sealed = 0; state.mana += g; state.total += g;
  popAt('+' + fmt(g)); ripple(true); castFlash(); setChant('封印が解けた +' + fmt(g), 3000); render(); save(false);
}
function releaseCharge(){
  if(!state.charge || active('charge')) return;
  const g = Math.round(state.charge*(1 + 2*pw('charge'))); state.charge = 0; earn(g);
  popAt('雷 +' + fmt(g)); ripple(true); castFlash(); render(); save(false);
}
function releaseGlacier(){
  if(!state.glacier) return;
  const sec = Math.min(60, (Date.now() - state.glacier)/1000);
  const g = Math.round(sec*(perSec()*2 + clickPower()*5)*state.glacierBoost); state.glacier = 0; earn(g);
  popAt('氷 +' + fmt(g)); ripple(true); setChant('氷河が砕けた +' + fmt(g), 3000); render(); save(false);
}
function setStatus(t){ $('status').textContent = t; }
function nowLabel(){ return new Date().toLocaleTimeString('ja-JP', {hour:'2-digit', minute:'2-digit'}); }

let noSave = false;
function load(){
  let raw = null;
  try{
    raw = localStorage.getItem(KEY);
    if(!raw){ setStatus('新しい旅の始まり'); return; }
    const d = JSON.parse(raw);
    if(Number.isFinite(d.mana)) state.mana = d.mana;
    if(Number.isFinite(d.total)) state.total = d.total;
    ITEMS.forEach(i => { if(d.owned && Number.isFinite(d.owned[i.id])) state.owned[i.id] = d.owned[i.id]; });
    state.total = Math.max(state.total, state.mana);
    if(Number.isInteger(d.grow)) state.grow = Math.max(0, Math.min(GROW.length, d.grow));
    if(Number.isFinite(d.clicks)) state.clicks = Math.max(0, d.clicks);
    if(ELS[d.el]) state.el = d.el;
    if(Number.isFinite(d.sealed)) state.sealed = Math.max(0, d.sealed);
    state.echo = +d.echo > 1 ? +d.echo : d.echo ? 1.5 : 0;
    if(d.eng) Object.keys(state.eng).forEach(k => { if(Number.isFinite(d.eng[k])) state.eng[k] = d.eng[k]; });
    if(d.on) SPELLS.forEach(sp => { if(Array.isArray(d.on[sp.id])) state.on[sp.id] = d.on[sp.id].filter(k => ENG[k]).slice(0, 2); });
    if(Number.isFinite(d.casts)) state.casts = d.casts;
    if(Number.isInteger(d.reborn)) state.reborn = Math.max(0, d.reborn);
    ['charge','glacier','glacierBoost'].forEach(k => { if(Number.isFinite(d[k])) state[k] = d[k]; });
    let rf = 0;
    if(Array.isArray(d.orn)) d.orn.slice(0, 5).forEach((c, b) => { for(let l = 0; l < Math.min(3, c|0); l++) rf += Math.round(600*Math.pow(5, b)*Math.pow(3, l)); });
    if(rf){ state.mana += rf; state.total += rf; }
    if(d.spells) SPELLS.forEach(sp => { const o = d.spells[sp.id]; if(o){ if(Number.isFinite(o.cd)) state.spells[sp.id].cd = o.cd; if(Number.isFinite(o.fx)) state.spells[sp.id].fx = o.fx; ['len','pw','cdLen'].forEach(k => { if(Number.isFinite(o[k])) state.spells[sp.id][k] = o[k]; }); } });
    if(rf){ save(false); setStatus('旧・装飾の購入分を魔力に払い戻しました'); } else setStatus('続きから再開');
  }catch(e){
    // 壊れたデータは別のキーに退避する。退避できなければ上書きしない
    try{
      if(raw === null) throw e;
      localStorage.setItem(KEY + '-broken', raw); setStatus('保存データが壊れていたため退避しました');
    }catch(x){ noSave = true; setStatus('読み込めないため、保存を停止中'); }
  }
}
function save(manual){
  if(noSave) return;
  try{
    localStorage.setItem(KEY, JSON.stringify({mana:state.mana, total:state.total, owned:state.owned, spells:state.spells, grow:state.grow, clicks:state.clicks, el:state.el, sealed:state.sealed, echo:state.echo, eng:state.eng, on:state.on, casts:state.casts, reborn:state.reborn, charge:state.charge, glacier:state.glacier, glacierBoost:state.glacierBoost}));
    setStatus((manual ? '保存しました ' : '自動保存 ') + nowLabel());
  }catch(e){ setStatus('この環境では保存できません'); }
}

function buildShop(){
  $('shop').innerHTML = '';
  ITEMS.forEach(i => {
    const b = document.createElement('button');
    b.className = 'item'; b.id = 'item-'+i.id;
    b.innerHTML = '<span class="name"></span><span class="cost"></span><span class="desc"></span>';
    b.addEventListener('click', () => buy(i));
    $('shop').appendChild(b);
  });
}
let qty = 1;   // 0 は「最大」
function deal(i){
  let n = 0, c = 0;
  if(qty){ for(; n < qty; n++) c += cost(i, n); }
  else { while(c + cost(i, n) <= state.mana) c += cost(i, n++); if(!n){ n = 1; c = cost(i); } }
  return {n, c};
}
function buy(i){
  const {n, c} = deal(i);
  if(state.mana < c) return;
  state.mana -= c; state.owned[i.id] += n; render(); save(false);
}
function render(){
  renderGrow(); renderAwaken();
  if(state.mana >= AWAKEN && !state.el && $('dlg').hidden) openDlg();
  $('mana').textContent = fmt(state.mana);
  $('cps').textContent = fmt(perSec());
  let teaserShown = false;
  ITEMS.forEach((i, idx) => {
    const b = $('item-'+i.id);
    const q = (s) => b.querySelector(s);
    if(isVisible(i, idx)){
      b.hidden = false;
      q('.name').textContent = i.name + '(所持 ' + state.owned[i.id] + ')';
      const {n, c} = deal(i);
      q('.cost').textContent = (n > 1 ? '×' + n + ' ・ ' : '') + fmt(c);
      q('.desc').textContent = i.desc;
      b.disabled = state.mana < c;
    } else if(!teaserShown){
      teaserShown = true; b.hidden = false; b.disabled = true;
      q('.name').textContent = '？？？';
      q('.cost').textContent = '—';
      q('.desc').textContent = 'もっと魔力を集めると現れる';
    } else { b.hidden = true; }
  });
}
$('circle').addEventListener('click', e => {
  releaseGlacier();
  state.ember = Date.now() - state.lastClick < 1500 ? Math.min(40, state.ember + 1) : 0;
  state.lastClick = Date.now();
  let p = clickPower();
  if(active('radiance')) p += perSec()*0.5*pw('radiance');
  const crit = active('storm') && Math.random() < 0.25;
  if(crit) p *= 1 + 9*pw('storm');
  state.clicks++; if(active('charge')) state.charge += p; else earn(p);
  const r = $('wrap').getBoundingClientRect();
  const x = e.clientX ? e.clientX - r.left : r.width/2, y = e.clientY ? e.clientY - r.top : r.height/2;
  const s = document.createElement('span');
  s.className = 'pop'; s.textContent = (active('charge') ? '蓄 ' : active('seal') ? '封 ' : '') + (crit ? '雷 +' : '+') + fmtP(p); if(crit) ripple(false);
  s.style.left = (x - 12 + (Math.random()*20-10)) + 'px'; s.style.top = (y - 20) + 'px';
  $('wrap').appendChild(s); setTimeout(() => s.remove(), 900); burst(x, y);
  render();
});
let last = performance.now();
setInterval(() => {
  const now = performance.now(), dt = (now - last)/1000; last = now;
  const t = Date.now();
  // この区間のうち効果が続いていた秒数
  const overlap = id => Math.max(0, Math.min(dt, (state.spells[id].fx - (t - dt*1000))/1000));
  const ps = perSec(), sealT = overlap('seal'), famT = overlap('familiar'), umbT = overlap('umbra');
  if(ps > 0){ earn(ps*sealT, true); earn(ps*(dt - sealT), false); }
  if(famT > 0) earn(clickPower()*5*pw('familiar')*famT);
  if(umbT > 0) earn(clickPower()*12*pw('umbra')*umbT);
  releaseSeal(); releaseCharge();
  if(state.glacier && t - state.glacier >= 60000) releaseGlacier();
  render();
}, 100);

$('qty').addEventListener('click', e => {
  const b = e.target.closest('.mini'); if(!b) return;
  qty = +b.dataset.q; [...$('qty').children].forEach(x => x.classList.toggle('warn', x === b)); render();
});
$('save').addEventListener('click', () => save(true));
$('export').addEventListener('click', () => {
  save(false);
  let raw = null; try{ raw = localStorage.getItem(KEY); }catch(e){}
  if(!raw){ setStatus('書き出せるデータがありません'); return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([raw], {type:'application/json'}));
  a.download = '魔法陣セーブ_' + new Date().toLocaleDateString('sv-SE') + '.json';
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); setStatus('書き出しました');
});
$('import').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', async () => {
  const f = $('file').files[0]; $('file').value = '';
  if(!f) return;
  try{
    const text = await f.text(), d = JSON.parse(text);
    if(!d || !Number.isFinite(d.mana) || typeof d.owned !== 'object') throw 0;
    const old = localStorage.getItem(KEY);
    if(old) localStorage.setItem(KEY + '-before-import', old);
    localStorage.setItem(KEY, text);
    noSave = true; location.reload();   // 再読み込み前の自動保存で上書きしない
  }catch(e){ setStatus('このファイルは読み込めません'); }
});
// 3回押すとリセット(1回目・2回目は確認メッセージを表示)
const RESET_MSGS = ['本当に最初からやり直しますか?', '本当に? 保存データも消えます'];
const RESET_LABELS = ['はい', 'はい、消します'];
let resetStep = 0, resetTimer = null;
function resetCancel(){
  clearTimeout(resetTimer); resetTimer = null; resetStep = 0;
  $('reset').textContent = '最初から'; $('reset').classList.remove('warn'); $('warn').textContent = '';
}
$('reset').addEventListener('click', () => {
  const b = $('reset');
  if(resetStep < RESET_MSGS.length){
    $('warn').textContent = RESET_MSGS[resetStep];
    b.textContent = RESET_LABELS[resetStep]; b.classList.add('warn');
    resetStep++;
    clearTimeout(resetTimer); resetTimer = setTimeout(resetCancel, 4000);
    return;
  }
  resetCancel();
  state.mana = 0; state.total = 0; ITEMS.forEach(i => state.owned[i.id] = 0); SPELLS.forEach(sp => state.spells[sp.id] = {cd:0, fx:0}); seq = []; state.sealed = 0; state.echo = 0; state.eng = {amp:0, long:0, pin:0}; state.on = {}; state.casts = 0; state.reborn = 0; state.ember = 0; state.charge = 0; state.glacier = 0; state.grow = 0; state.clicks = 0; state.el = null; closeDlg(); applyElement();
  try{ localStorage.removeItem(KEY); noSave = false; }catch(e){}
  setStatus('最初からやり直し'); render(); updateSpells(); showTab('shop');
});
setInterval(() => save(false), 10000);
document.addEventListener('visibilitychange', () => { if(document.hidden) save(false); });
window.addEventListener('pagehide', () => save(false));

// ---- 呪文 ----
let seq = [], seqStart = 0, seqTimer = null, msgTimer = null, lastUnlocked = -1, known = [];
const unlocked = () => SPELLS.filter(sp => (!sp.el || sp.el === state.el) && state.total >= sp.need);
const defaultChant = () => unlocked().length ? 'ルーンを順に唱えて呪文を使おう' : '魔法陣をクリックして魔力を集めよう';
function setChant(t, ttl){
  $('chant').textContent = t;
  clearTimeout(msgTimer);
  if(ttl) msgTimer = setTimeout(() => setChant(seq.length ? seq.join(' ') + ' …' : defaultChant()), ttl);
}
function popAt(t){
  const r = $('wrap').getBoundingClientRect();
  const el = document.createElement('span');
  el.className = 'pop'; el.textContent = t;
  el.style.left = (r.width/2 - 24) + 'px'; el.style.top = (r.height/2 - 20) + 'px';
  $('wrap').appendChild(el); setTimeout(() => el.remove(), 900);
}
function buildSpells(){
  SPELLS.forEach(sp => {
    const row = document.createElement('div');
    row.className = 'spell'; row.id = 'sp-' + sp.id; row.hidden = true;
    row.innerHTML = '<span><span class="sn">' + sp.name + '</span><span class="sd">' + sp.desc + '</span></span><span class="sp">' + sp.pat.join('') + '</span><span class="ss"></span><span class="bar"></span>';
    $('book').appendChild(row);
  });
}
function updateSpells(){
  const now = Date.now(), list = unlocked();
  $('tab-book').hidden = !list.length; $('runes').hidden = !list.length;
  let any = false;
  SPELLS.forEach(sp => {
    const row = $('sp-' + sp.id), st = state.spells[sp.id];
    row.hidden = !list.includes(sp);
    if(row.hidden) return;
    let txt = '準備完了', pct = 0, cls = '';
    if(st.fx > now){ txt = '効果 ' + Math.ceil((st.fx - now)/1000) + '秒'; pct = (st.fx - now)/((st.len || sp.dur)*1000)*100; cls = ' fx'; any = true; }
    else if(st.cd > now){ txt = 'あと ' + Math.ceil((st.cd - now)/1000) + '秒'; pct = (st.cd - now)/((st.cdLen || sp.cd)*1000)*100; cls = ' cd'; }
    if(sp.id === 'echo' && state.echo) txt = '共鳴中';
    if(sp.id === 'glacier' && state.glacier) txt = '蓄え中 ' + Math.floor((now - state.glacier)/1000) + '秒';
    row.className = 'spell' + cls + (sp.el ? ' e e-' + sp.el : '');
    row.querySelector('.ss').textContent = txt;
    row.querySelector('.sp').textContent = patOf(sp).join('');
    row.querySelector('.sd').textContent = sp.desc.replace(/\(詠唱.*?\)/, '') + (limitOf(sp) ? '(詠唱' + limitOf(sp) + '秒以内)' : '') + (marks(sp).length ? ' 【' + marks(sp).map(k => ENG[k].n).join('・') + '】' : '');
    row.querySelector('.bar').style.width = Math.min(100, pct) + '%';
  });
  $('circle').classList.toggle('charged', any);
  if(list.length !== lastUnlocked){
    const first = lastUnlocked < 0; lastUnlocked = list.length;
    if(first) setChant(defaultChant());
    else if(!list.length) setChant(defaultChant());
    else setChant('新しい呪文を覚えた「' + (list.find(x => !known.includes(x.id)) || list[list.length-1]).name + '」', 3500);
  }
  known = list.map(x => x.id);
  renderEng(list);
}
function cast(sp){
  const now = Date.now(), st = state.spells[sp.id], m = marks(sp), has = k => m.includes(k);
  if(st.cd > now){ setChant('「' + sp.name + '」はまだ冷却中', 1800); return; }
  if(sp.id === 'stasis' && !SPELLS.some(o => state.spells[o.id].fx > now)){ setChant('延ばせる効果がない', 1800); return; }
  const boost = state.echo && sp.id !== 'echo' ? state.echo : 1;
  if(boost > 1) state.echo = 0;
  const r = has('rebound') && Math.random() < 0.2 ? 2 : 1;
  st.pw = 1 + (has('amp') ? 0.3 : 0) + (has('pin') ? 0.6 : 0);
  st.cdLen = sp.cd * (1 + (has('long') ? 0.3 : 0) - (has('swift') ? 0.3 : 0) + (has('rebound') ? 0.5 : 0));
  st.cd = now + st.cdLen*1000;
  if(sp.dur){ st.len = sp.dur*boost*r*(has('long') ? 1.5 : 1); st.fx = now + st.len*1000; }
  if(sp.id === 'echo') state.echo = 1 + 0.5*st.pw*r;
  const sec = st.pw*boost*r;
  if(sp.id === 'warp') SPELLS.forEach(o => { if(o !== sp) state.spells[o.id].cd -= 30000*sec; });
  if(sp.id === 'rift') SPELLS.forEach(o => { if(o === sp) return; const x = state.spells[o.id]; x.cd = 0; if(x.fx > now){ x.fx += 15000*sec; x.len = (x.len || o.dur) + 15*sec; } });
  if(sp.id === 'dawn') SPELLS.forEach(o => { if(o !== sp) state.spells[o.id].cd -= 15000*sec; });
  if(sp.id === 'pact') state.mana *= 0.9;
  if(sp.id === 'tithe'){ lost = state.mana*0.3; state.mana -= lost; }
  if(sp.id === 'stasis') SPELLS.forEach(o => { const x = state.spells[o.id]; if(x.fx > now){ x.fx += 10000*sec; x.len = (x.len || o.dur) + 10*sec; } });
  if(sp.id === 'ember') state.ember = 0;
  if(sp.id === 'offering') state.mana *= 0.8;
  if(sp.id === 'glacier'){ state.glacier = now; state.glacierBoost = sec; }
  if(sp.gain){
    const g = Math.round(sp.gain()*sec);
    earn(g); popAt('+' + fmt(g));
  }
  const before = ['swift','rebound'].map(owned);
  state.casts++;
  const got = ['swift','rebound'].filter((k, n) => owned(k) > before[n]).map(k => ENG[k].n);
  ripple(true); castFlash();
  setChant(got.length ? '刻印「' + got.join('」「') + '」を授かった' : (boost > 1 ? '共鳴して' : '') + '「' + sp.name + '」を唱えた' + (r > 1 ? ' 反響!' : '') + (sp.id === 'dice' ? (lucky ? ' 大当たり!' : ' 外れ…') : ''), 2500);
  render(); updateSpells(); save(false);
}
function mysticBackfire(){
  if(state.el === 'mystic' && seq[0] === 'ᛜ' && seq.length >= 4){ state.mana *= 0.97; return ' 魔力が暴走して3%失った'; }
  return '';
}
$('runes').addEventListener('click', e => {
  const b = e.target.closest('.rune'); if(!b) return;
  if(!seq.length) seqStart = Date.now();
  seq.push(b.dataset.r);
  clearTimeout(seqTimer);
  seqTimer = setTimeout(() => { seq = []; setChant(defaultChant()); }, 4000);
  const list = unlocked();
  const exact = list.find(sp => patOf(sp).join('') === seq.join(''));
  if(exact){
    const late = limitOf(exact) && Date.now() - seqStart > limitOf(exact)*1000, bf = late ? mysticBackfire() : '';
    seq = []; clearTimeout(seqTimer);
    if(late) setChant('詠唱が遅すぎた…' + bf, 2400);
    else cast(exact);
    return;
  }
  const ok = list.some(sp => patOf(sp).join('').startsWith(seq.join('')));
  if(!ok){ const bf = mysticBackfire(); seq = []; clearTimeout(seqTimer); setChant('詠唱は途切れた…' + bf, 2400); return; }
  setChant(seq.join(' ') + ' …');
});
setInterval(updateSpells, 250);

// ---- 刻印 ----
$('eshop').innerHTML = Object.keys(ENG).map(k => '<button class="item" data-k="' + k + '"><span class="name"></span><span class="cost"></span><span class="desc">' + ENG[k].d + '</span></button>').join('');
$('eon').innerHTML = Object.keys(ENG).map(k => '<button class="mini" data-k="' + k + '"></button>').join('');
function renderEng(list = unlocked()){
  $('tab-eng').hidden = !list.length || state.total < 5000;
  const sel = $('esel'), ids = list.map(sp => sp.id).join();
  if(sel.dataset.ids !== ids){
    const v = sel.value;
    sel.innerHTML = list.map(sp => '<option value="' + sp.id + '">' + sp.name + '</option>').join('');
    sel.dataset.ids = ids; if(list.some(sp => sp.id === v)) sel.value = v;
  }
  const sp = list.find(x => x.id === sel.value);
  [...$('eshop').children].forEach(b => {
    const k = b.dataset.k, e = ENG[k];
    b.querySelector('.name').textContent = e.n + '(空き ' + (owned(k) - used(k)) + ' / ' + owned(k) + ')';
    b.querySelector('.cost').textContent = e.every ? 'あと' + (e.every - state.casts % e.every) + '回詠唱' : fmt(price(k));
    b.disabled = !!e.every || state.mana < price(k);
  });
  [...$('eon').children].forEach(b => {
    const k = b.dataset.k, on = !!sp && marks(sp).includes(k);
    b.textContent = (on ? '◆ ' : '◇ ') + ENG[k].n;
    b.classList.toggle('warn', on); b.setAttribute('aria-pressed', on);
    b.disabled = !sp || (!on && (marks(sp).length >= 2 || owned(k) <= used(k) || (k === 'long' && !sp.dur)));
  });
}
$('eshop').addEventListener('click', e => {
  const b = e.target.closest('.item'); if(!b) return;
  const k = b.dataset.k;
  if(ENG[k].every || state.mana < price(k)) return;
  state.mana -= price(k); state.eng[k]++; render(); renderEng(); save(false);
});
$('eon').addEventListener('click', e => {
  const b = e.target.closest('.mini'), sp = SPELLS.find(x => x.id === $('esel').value);
  if(!b || !sp) return;
  const k = b.dataset.k, m = marks(sp), next = m.includes(k) ? m.filter(x => x !== k) : [...m, k];
  const c = clash(sp, next);
  if(c){ $('enote').textContent = '「' + c.name + '」と詠唱がぶつかるため、変えられません'; return; }
  $('enote').textContent = ''; state.on[sp.id] = next; seq = []; updateSpells(); save(false);
});
$('esel').addEventListener('change', () => { $('enote').textContent = ''; renderEng(); });

// ---- タブ・魔法陣の成長 ----
function showTab(id){
  ['shop','book','grow','eng'].forEach(k => {
    $('p-'+k).hidden = k !== id;
    $('tab-'+k).classList.toggle('on', k === id);
    $('tab-'+k).setAttribute('aria-selected', k === id);
  });
}
document.querySelector('.tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if(t) showTab(t.dataset.p); });
let growNodes = [], innerNodes = [], eldNodes = [], lastGrow = -1, lastInner = -1, curH = 158, tgtH = 158, animH = false;
function setView(h){ $('circle').querySelector('svg').setAttribute('viewBox', (150-h) + ' ' + (150-h) + ' ' + (2*h) + ' ' + (2*h)); $('aura').setAttribute('r', ((h-12)*1.32).toFixed(1)); }
function stepView(){
  curH += (tgtH - curH) * 0.1;
  if(Math.abs(tgtH - curH) < 0.3){ curH = tgtH; animH = false; }
  setView(curH);
  if(animH) requestAnimationFrame(stepView);
}
function goView(instant){
  tgtH = VH[state.grow] + (state.el === 'mystic' && state.grow === 5 ? 44 : 0);
  if(instant){ curH = tgtH; setView(curH); }
  else if(!animH){ animH = true; requestAnimationFrame(stepView); }
}
function castFlash(){
  const c = $('circle');
  c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash');
  setTimeout(() => c.classList.remove('flash'), 1150);
}
function ripple(big){
  const r = document.createElement('span');
  r.className = 'ripple' + (big ? ' big' : '');
  $('wrap').appendChild(r); setTimeout(() => r.remove(), big ? 1400 : 900);
}
function burst(x, y){
  for(let k = 0; k < 5; k++){
    const a = Math.random()*Math.PI*2, d = 26 + Math.random()*30, e = document.createElement('span');
    e.className = 'spark'; e.style.left = x + 'px'; e.style.top = y + 'px';
    e.style.setProperty('--dx', (Math.cos(a)*d).toFixed(0) + 'px'); e.style.setProperty('--dy', (Math.sin(a)*d).toFixed(0) + 'px');
    $('wrap').appendChild(e); setTimeout(() => e.remove(), 700);
  }
}
function buildMotes(){
  for(let k = 0; k < 18; k++){
    const e = document.createElement('span'), z = 1 + Math.random()*2;
    e.className = 'mote'; e.style.left = (Math.random()*100) + '%'; e.style.width = e.style.height = z + 'px';
    e.style.animationDuration = (16 + Math.random()*18) + 's'; e.style.animationDelay = '-' + (Math.random()*30) + 's';
    $('motes').appendChild(e);
  }
}
function mkBands(list, host){
  host.innerHTML = [0,1,2,3,4,5].map(b => '<g class="bd" data-b="' + b + '">' + list.map((g, i) => g.b === b ? '<g class="gl' + g.cls + '" style="' + g.st + '" data-i="' + i + '">' + g.svg + '</g>' : '').join('') + '</g>').join('');
  return [...host.querySelectorAll('.gl')];
}
// 小魔法陣: 後半の強化で陣の奥に現れる。外の2つは外枠に対する比率(d,s)、内の2つは中心に固定の半径(r)
const SATS = [
  {it:'summon',    n:5, a:42,  d:.93, s:.21,  t:50, art:ring(100) + zig(24, 93, 7) + ring(70) + poly(5, 46) + orbs(5, 46, 13)},
  {it:'library',   n:5, a:0,   d:0,   r:97,  t:65, art:ring(100) + ring(86) + ticks(24, 22, 86) + ring(22)},
  {it:'dragon',    n:3, a:222, d:.94, s:.19,  t:58, art:ring(100) + ticks(48, 88, 100) + ring(88) + star(8, 3, 88) + ring(30)},
  {it:'worldtree', n:1, a:0,   d:0,   r:44, t:72, art:ring(100) + ring(88) + poly(6, 88) + poly(6, 88, 30) + ring(42) + ring(14)},
];
// 神秘の最終形態(Lv5): 七つの大円と七芒星の網、中心の文字環、外枠にまたがる7つの異なる小魔法陣、珠の連なり
const FIN = (() => {
  const SZ = [38, 26, 34, 24, 40, 28, 32], T = [50, 64, 44, 72, 58, 80, 66];
  const ang = k => k*360/7, hf = k => Math.asin(SZ[k]/316)*180/Math.PI;
  const ARTS = [
    ring(100) + ring(90) + star(8, 3, 88) + orbs(8, 64, 9) + ring(34),
    ring(100) + ticks(36, 86, 100) + ring(86) + poly(6, 80) + poly(6, 80, 30) + ring(30),
    ring(100) + runes(10, 78, 20, 3) + ring(60) + star(5, 2, 56) + ring(14),
    ring(100) + ring(72) + arcs(6, 86, 40, 0, 3) + star(7, 3, 66) + ring(24),
    ring(100) + zig(16, 88, 8) + ring(66) + poly(4, 60) + poly(4, 60, 45) + ring(24),
    ring(100) + ring(88) + ticks(60, 88, 100) + star(9, 4, 80) + ring(30) + orbs(3, 52, 10),
    ring(100) + ring(92) + star(12, 5, 90) + ring(52) + poly(3, 48) + poly(3, 48, 60),
  ];
  const sat = k => '<g transform="translate(' + xy(316, ang(k)).replace(',', ' ') + ') scale(' + (SZ[k]/100).toFixed(3) + ') translate(-150 -150)"><circle cx="150" cy="150" r="102" fill="#101114"/><g class="spin' + (k % 2 ? ' rev' : '') + '" style="animation-duration:' + T[k] + 's">' + ARTS[k] + '</g></g>';
  const chain = (a0, a1, n) => [...Array(n)].map((_, k) => { const t = (k + .5)/n, [x, y] = xy(316, a0 + (a1 - a0)*t).split(','), r = 2.5 + 5*Math.sin(Math.PI*t); return '<circle cx="' + x + '" cy="' + y + '" r="' + r.toFixed(1) + '" fill="#101114"/><circle cx="' + x + '" cy="' + y + '" r="' + (r*.4).toFixed(1) + '" fill="#e4dfd5" stroke="none"/>'; }).join('');
  const petals = [...Array(7)].map((_, k) => { const [x, y] = xy(208, ang(k) + 360/14).split(','); return '<circle cx="' + x + '" cy="' + y + '" r="104"/>'; }).join('');
  let g = '<g style="stroke:var(--el)" stroke-opacity=".5">' + petals + star(7, 2, 316) + '</g>';
  g += '<g class="spin" style="animation-duration:120s">' + ring(58) + ring(44) + runes(14, 51, 10, 5) + '</g>';
  g += '<g class="spin" style="animation-duration:18s"><circle cx="150" cy="122" r="14"/><circle cx="150" cy="122" r="7"/><circle cx="150" cy="122" r="2" fill="#e4dfd5" stroke="none"/></g>';
  [0, 2, 4].forEach(k => { g += chain(ang(k) + hf(k) + 3, ang(k + 1) - hf(k + 1) - 3, 7); });
  [1, 3, 5, 6].forEach(k => { g += at(316, ang(k) + 360/14, 'M0-15L5 0 0 15-5 0Z', 1, ang(k) + 360/14); });
  for(let k = 0; k < 7; k++) g += sat(k);
  return g;
})();
function renderFin(){
  const f = $('fin'), on = state.el === 'mystic' && state.grow === 5;
  if(on && !f.firstChild){ f.innerHTML = FIN; void f.getBoundingClientRect(); }
  f.classList.toggle('on', on);
  if(!on && f.firstChild && !f.dataset.t){ f.dataset.t = 1; setTimeout(() => { f.dataset.t = ''; if(!f.classList.contains('on')) f.innerHTML = ''; }, 1200); }
}
let satCount = -1;
function renderSats(){
  const R = FR[state.grow];
  let c = 0;
  [...$('sats').children].forEach((g, i) => {
    const m = SATS[i], on = state.owned[m.it] >= m.n;
    if(on) c++;
    g.classList.toggle('on', on);
    g.setAttribute('transform', 'translate(' + xy(R*m.d, m.a).replace(',', ' ') + ') scale(' + ((m.r || R*m.s)/100).toFixed(3) + ') translate(-150 -150)');
  });
  if(satCount >= 0 && c > satCount) setChant('小さな魔法陣が現れた', 2500);
  satCount = c;
}
function buildGrow(){
  $('sats').innerHTML = SATS.map((m, i) => '<g class="gl sat"><g class="spin' + (i%2 ? ' rev' : '') + '" style="animation-duration:' + m.t + 's">' + m.art + '</g></g>').join('');
  $('growth').innerHTML = GROW.map((g, i) => '<g class="gl' + g.cls + '" style="' + g.st + '" data-l="' + (i+1) + '">' + g.svg + '</g>').join('');
  growNodes = [...document.querySelectorAll('#growth .gl')];
  innerNodes = mkBands(DECOR, $('inner'));
}
// 属性の覚醒
let pend = null, reMode = false;
const AWAKE_TEXT = $('dlg').querySelector('p').innerHTML;
function openDlg(re = false){
  reMode = re;
  const keys = re === 'my' || (re && state.el === 'mystic') ? ['mystic'] : re ? ['light','dark'] : Object.keys(ELS).filter(k => !ELS[k].re && !ELS[k].my);
  $('dttl').textContent = re ? '転生' : '属性の覚醒';
  $('dlg').querySelector('p').innerHTML = !re ? AWAKE_TEXT : '魔力、アイテム、外枠、呪文の解放は最初に戻ります。刻印と詠唱回数は残ります。<br>' + (keys[0] === 'mystic' ? '光と闇を超えた先に、ただ一つ「神秘」が待っています。<br>神秘を選ぶと光・闇には戻れず、もう転生はできません。' : '光か闇を選んでください。');
  $('dcancel').hidden = !re; $('dgo').textContent = re ? '転生する' : 'この属性に決める';
  $('els').innerHTML = keys.map(k => '<button class="elc" data-k="' + k + '" style="--c:' + ELS[k].c + '"><b>' + ELS[k].n + '</b><span>' + ELS[k].t + '</span><small>' + ELS[k].d + '</small></button>').join('');
  pend = null; $('dgo').disabled = true; $('dnote').textContent = '';
  document.querySelectorAll('.elc').forEach(b => b.classList.remove('sel'));
  $('dlg').hidden = false; document.querySelector('.elc').focus();
}
function closeDlg(){ $('dlg').hidden = true; }
$('els').addEventListener('click', e => {
  const b = e.target.closest('.elc'); if(!b) return;
  pend = b.dataset.k;
  document.querySelectorAll('.elc').forEach(x => x.classList.toggle('sel', x === b));
  $('dnote').textContent = '「' + ELS[pend].n + '」を選びます。';
  $('dgo').disabled = false;
});
$('dgo').addEventListener('click', () => {
  if(!pend) return;
  if(reMode) doRebirth(); else if(state.el) return;
  state.el = pend; closeDlg(); applyElement(); ripple(true); castFlash();
  setChant('「' + ELS[state.el].n + '」の力が目覚めた', 3500);
  render(); updateSpells(); save(false);
});
function doRebirth(){
  state.reborn++; state.mana = 0; state.total = 0; state.grow = 0; state.clicks = 0;
  ITEMS.forEach(i => state.owned[i.id] = 0);
  SPELLS.forEach(sp => { state.spells[sp.id] = {cd:0, fx:0}; if(sp.el) delete state.on[sp.id]; });
  state.sealed = 0; state.echo = 0; state.ember = 0; state.charge = 0; state.glacier = 0;
  seq = []; showTab('shop');
}
$('rebirth').addEventListener('click', () => { if(state.total >= REBIRTH) openDlg(true); });
$('rebirth2').addEventListener('click', () => { if(state.total >= REBIRTH2) openDlg('my'); });
$('dcancel').addEventListener('click', closeDlg);
function applyElement(){
  const k = state.el, e = ELS[k];
  [$('wrap'), document.body].forEach(x => k ? x.setAttribute('data-el', k) : x.removeAttribute('data-el'));
  growNodes.forEach((g, i) => g.innerHTML = frameSvg(k, i));
  eldNodes = k ? mkBands(EL_DECOR[k], $('eld')) : ($('eld').innerHTML = '', []);
  const r = $('rune-el'); r.hidden = !(k && e.rune);
  if(k && e.rune){ r.textContent = e.rune; r.dataset.r = e.rune; r.setAttribute('aria-label', e.n + 'のルーン'); }
  updateSpells();
}
function renderAwaken(){
  const k = state.el, a = $('awaken');
  a.style.color = k ? ELS[k].c : '';
  a.textContent = (k ? '属性 ・ ' + ELS[k].n + '(' + ELS[k].t + ')' : '') + (state.reborn ? ' / 転生 ' + state.reborn + '回' : '');
  $('rebirth').hidden = !(state.total >= REBIRTH && k && !ELS[k].re && !ELS[k].my);
  $('rebirth2').hidden = !(state.total >= REBIRTH2 && k && ELS[k].re);
}
function renderGrow(){
  renderSats(); renderFin();
  const L = state.grow, nx = GROW[L];
  if(L !== lastGrow){ goView(lastGrow < 0); lastGrow = L;
    const w = $('wrap'); w.style.setProperty('--sz', (0.58 + 0.42*L/5 + (state.el === 'mystic' && L === 5 ? 0.1 : 0)).toFixed(3)); w.style.setProperty('--p', (L/5).toFixed(2)); w.dataset.l = L; }
  $('tab-grow').hidden = !(L > 0 || state.total >= GROW[0].cost * 0.7);
  growNodes.forEach(g => g.classList.toggle('on', +g.dataset.l <= L));
  document.querySelectorAll('#inner .bd, #eld .bd').forEach(e => e.style.display = +e.dataset.b <= L ? '' : 'none');
  let cnt = 0;
  const sync = (nodes, list) => nodes.forEach(g => { const d = list[+g.dataset.i], on = d.b <= L && state.owned[d.it] >= d.n; if(on) cnt++; g.classList.toggle('on', on); });
  sync(innerNodes, DECOR); if(state.el) sync(eldNodes, EL_DECOR[state.el]);
  if(cnt !== lastInner){
    if(lastInner >= 0 && cnt > lastInner) setChant('魔法陣に新しい紋様が浮かんだ', 2500);
    lastInner = cnt;
  }
  $('gl-n').textContent = 'Lv ' + L + ' / ' + GROW.length;
  $('gl-pips').textContent = '◆'.repeat(L) + '◇'.repeat(GROW.length - L);
  $('gl-now').textContent = '全ての魔力 +' + Math.round((growMult() - 1) * 100) + '%';
  const b = $('gl-buy');
  if(nx){
    b.querySelector('.name').textContent = '広げる: ' + nx.name;
    b.querySelector('.cost').textContent = fmt(nx.cost);
    b.querySelector('.desc').textContent = '魔法陣が一回り大きくなり、全ての魔力が +' + Math.round(GROW_RATE*100) + '%';
    b.disabled = state.mana < nx.cost;
  } else {
    b.querySelector('.name').textContent = '魔法陣は完成した';
    b.querySelector('.cost').textContent = '—';
    b.querySelector('.desc').textContent = '';
    b.disabled = true;
  }
}
$('gl-buy').addEventListener('click', () => {
  const nx = GROW[state.grow];
  if(!nx || state.mana < nx.cost) return;
  state.mana -= nx.cost; state.grow++; ripple(true); render(); save(false);
});

buildShop(); buildSpells(); buildGrow(); buildMotes(); load(); applyElement(); render(); updateSpells();
