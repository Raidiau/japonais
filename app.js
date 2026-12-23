'use strict';
{
const $ = (s, r = document) => r.querySelector(s);
const vue = $('#vue'), fiche = $('#fiche');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const ja = (s) => `<span lang="ja">${esc(s)}</span>`;

/* ---------- Kana et lecture ---------- */
const BASE = 'あ a い i う u え e お o か ka き ki く ku け ke こ ko さ sa し shi す su せ se そ so た ta ち chi つ tsu て te と to な na に ni ぬ nu ね ne の no は ha ひ hi ふ fu へ he ほ ho ま ma み mi む mu め me も mo や ya _ _ ゆ yu _ _ よ yo ら ra り ri る ru れ re ろ ro わ wa _ _ _ _ _ _ を o ん n'.split(' ');
const DAK = 'が ga ぎ gi ぐ gu げ ge ご go ざ za じ ji ず zu ぜ ze ぞ zo だ da ぢ ji づ zu で de ど do ば ba び bi ぶ bu べ be ぼ bo ぱ pa ぴ pi ぷ pu ぺ pe ぽ po'.split(' ');
const paires = (t) => t.reduce((a, x, i) => (i % 2 ? a[a.length - 1].push(x) : a.push([x]), a), []);
const PB = paires(BASE), PD = paires(DAK), PC = [];
for (const [k, r] of [...PB, ...PD]) if (/^[きしちにひみりぎじびぴ]$/.test(k)) {
  const s = r.slice(0, -1);
  for (const [y, v] of [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']]) PC.push([k + y, /^(sh|ch|j)$/.test(s) ? s + v : s + 'y' + v]);
}
const ROM = Object.fromEntries([...PB, ...PD, ...PC].filter((p) => p[0] !== '_'));
Object.assign(ROM, { ゔ: 'vu', ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', じぇ: 'je', しぇ: 'she', ちぇ: 'che', うぃ: 'wi', うぇ: 'we' });
const hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
const kata = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 96));
const estKata = (c) => /[ァ-ヺー]/.test(c), estKana = (c) => /[ぁ-ゖァ-ヺー]/.test(c), estKanji = (c) => /[\u3400-\u9fff]/.test(c);
function romaji(s) {
  s = hira(s); let o = '', d = false;
  for (let i = 0; i < s.length; i++) {
    let r = ROM[s.slice(i, i + 2)]; if (r) i++; else r = ROM[s[i]];
    if (s[i] === 'っ' && !r) { d = true; continue; }
    if (s[i] === 'ー') { o += o.slice(-1); continue; }
    if (!r) { o += s[i]; continue; }
    o += (d ? (r.startsWith('ch') ? 't' : r[0]) : '') + r; d = false;
  }
  return o;
}
// La particule は en fin de morceau se dit wa
const romSeg = (s) => { const r = romaji(s.k || s.t); return s.t.endsWith('は') ? r.replace(/ha$/, 'wa') : r; };
const INV = Object.entries(ROM).filter(([k]) => !/[ぢづを]/.test(k)).map(([k, r]) => [r, k]).concat([['wo', 'を'], ['si', 'し'], ['ti', 'ち'], ['tu', 'つ'], ['hu', 'ふ']]).sort((a, b) => b[0].length - a[0].length);
const rom = (h, b = 'span') => `<${b} class="rom">${h}</${b}>`; // affiché seulement si les rōmaji sont activés
// Texte français contenant du japonais
const mixte = (s) => esc(s).replace(/« /g, '«\u00a0').replace(/ (?=[»?!:;])/g, '\u00a0').replace(/[\u3040-\u30ff\u3400-\u9fff]+/g, (m) => `<span lang="ja">${m}</span>`);
function versKana(s) {
  let o = '';
  while (s) {
    if (/^([^aeioun])\1/.test(s) || s.startsWith('tch')) { o += 'っ'; s = s.slice(1); continue; }
    const p = INV.find(([r]) => s.startsWith(r)); if (!p) return null;
    o += p[1]; s = s.slice(p[0].length);
  }
  return o;
}
function dire(t, lent) {
  try {
    const u = new SpeechSynthesisUtterance(t); u.lang = 'ja-JP'; u.rate = lent ? 0.55 : 0.85;
    const v = speechSynthesis.getVoices().find((x) => x.lang.replace('_', '-').startsWith('ja')); if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (e) { /* pas de voix sur cet appareil */ }
}

// Mots que la voix de synthèse risque de lire autrement (明日 : あす, 七時 : ななじ…) : on lui donne les kana
const RISQUE = new Set('明日 七時 四時半 九時 何も 何か 何 何時 日本 私 方 お降り 一点 四人 四月 一日 開いて 開く 十五分 五分 十日 定休 日 口 今日 昨日 一人 二人 お一人様 中 八百'.split(' '));
const texteSon = (S) => S.map((s) => (s.k && RISQUE.has(s.t) ? s.k : s.t)).join('');
const sansVoix = () => { try { const v = speechSynthesis.getVoices(); return v.length > 0 && !v.some((x) => x.lang.replace('_', '-').startsWith('ja')); } catch (e) { return true; } };
try { speechSynthesis.getVoices(); } catch (e) { /* pas de synthèse vocale */ }

/* ---------- Mémoire et répétition espacée ---------- */
const CLE = 'japonais-v1', PAS = [0, 1, 3, 7, 21, 60];
const jour = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
let M = { srs: {}, perso: [], vus: 0, rom: false, lecons: {}, tampons: {}, ecoute: true };
const lireMemoire = (o) => ({ srs: o && typeof o.srs === 'object' && o.srs || {}, perso: Array.isArray(o && o.perso) ? o.perso.filter((k) => typeof k === 'string' && [...k].length === 1) : [], vus: +(o && o.vus) || 0, rom: !!(o && o.rom), lecons: o && typeof o.lecons === 'object' && o.lecons || {}, tampons: o && typeof o.tampons === 'object' && o.tampons || {}, ecoute: !(o && o.ecoute === false), etapes: o && typeof o.etapes === 'object' && o.etapes || {} });
try { M = lireMemoire(JSON.parse(localStorage.getItem(CLE))); } catch (e) { /* première ouverture */ }
const majRom = () => { document.body.classList.toggle('avecrom', M.rom); for (const b of document.querySelectorAll('[data-a=romaji]')) { b.textContent = M.rom ? 'Rōmaji : oui' : 'Rōmaji : non'; b.setAttribute('aria-pressed', M.rom); } };
const btRom = () => `<button class="bt p" data-a="romaji" aria-pressed="${M.rom}">Rōmaji : ${M.rom ? 'oui' : 'non'}</button>`;
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(M)); } catch (e) { /* stockage indisponible */ } };
// b : palier (0 à 6). d : jour de la prochaine révision. 6 = réussi encore 60 jours après
function noter(id, ok) {
  const j = jour(), s = M.srs[id] || { b: 0, d: j, n: 0 };
  s.n++;
  if (!ok) { s.b = 0; s.d = j; s.r = (s.r || 0) + 1; }
  else if (s.d <= j) { s.b = Math.min(6, s.b + 1); s.d = j + PAS[Math.min(5, s.b)]; }
  M.srs[id] = s; M.vus++; garder();
}
const du = (id) => M.srs[id] && M.srs[id].d <= jour();
const etat = (id) => { const s = M.srs[id]; return !s ? 'v' : s.b >= 5 ? 'a' : 'c'; }; // acquis = réussi 3 semaines après
const LIB = { v: 'À venir', c: 'En cours', a: 'Acquis' };

/* ---------- Données ---------- */
let EXEM = new Map(), KJ = [], K = new Map(), T = new Map(), GAB = [];
const nettoie = (r) => [...new Set(r.split('、').filter((x) => x && !x.startsWith('-')).map((x) => x.replace(/-$/, '')))];
const plat = (s) => s.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[’]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
const pts = (s) => { const o = []; for (let i = 0; i < s.length; i += 2) o.push([(s.charCodeAt(i) - 40) / 84 * 109, (s.charCodeAt(i + 1) - 40) / 84 * 109]); return o; };
async function charger() {
  const [a, b, e] = await Promise.all(['data/kanji.json', 'data/traits.json', 'data/exemples.json'].map((f) => fetch(f).then((r) => { if (!r.ok) throw new Error(f); return r.json(); })));
  KJ = a.map((r) => ({ k: r[0], fr: r[1], on: nettoie(r[2]), kun: nettoie(r[3]), n: r[4], ecole: r[5], freq: r[6], claude: r[7], el: r[8], p: plat(r[1]) }));
  K = new Map(KJ.map((x) => [x.k, x])); EXEM = new Map(e);
  T = new Map(b.map((r) => [r[0], r.slice(1).map(pts)]));
  GAB = KJ.map((x, i) => ({ k: x.k, i, s: normer(T.get(x.k)) }));
}

/* ---------- Reconnaissance du tracé ---------- */
function reech(p, n = 8) {
  const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const o = [], tot = L[L.length - 1]; let j = 0;
  if (!tot) return Array.from({ length: n }, () => p[0]);
  for (let k = 0; k < n; k++) {
    const s = tot * k / (n - 1); while (j < L.length - 2 && L[j + 1] < s) j++;
    const w = Math.min(1, (s - L[j]) / ((L[j + 1] - L[j]) || 1)); o.push([p[j][0] + w * (p[j + 1][0] - p[j][0]), p[j][1] + w * (p[j + 1][1] - p[j][1])]);
  }
  return o;
}
function normer(S) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (const s of S) for (const [x, y] of s) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
  // l'échelle peut différer un peu entre largeur et hauteur : la main n'a pas les proportions exactes
  const w = c - a, h = d - b, m = Math.max(w, h) || 1, sx = Math.max(w, m * 0.55), sy = Math.max(h, m * 0.55), mx = (a + c) / 2, my = (b + d) / 2;
  return S.map((s) => s.map(([x, y]) => [(x - mx) / sx, (y - my) / sy]));
}
const dist = (p, q) => {
  let d = 0; for (let i = 0; i < 8; i++) d += Math.hypot(p[i][0] - q[i][0], p[i][1] - q[i][1]);
  const ax = p[7][0] - p[0][0] - q[7][0] + q[0][0], ay = p[7][1] - p[0][1] - q[7][1] + q[0][1];
  return d / 8 + 0.35 * Math.hypot(ax, ay);
};
function reconnaitre(S, max = 8) {
  const U = normer(S.map((s) => reech(s))), n = U.length, R = [];
  for (const g of GAB) {
    const m = g.s.length, e = Math.abs(m - n); if (e > (n > 9 ? 2 : 1)) continue;
    let ordre = Infinity;
    if (!e) { ordre = 0; for (let i = 0; i < n; i++) ordre += dist(U[i], g.s[i]); }
    const pris = new Set(); let libre = 0; // sans tenir compte de l'ordre des traits
    for (let i = 0; i < Math.min(n, m); i++) {
      const u = n <= m ? U[i] : g.s[i], V = n <= m ? g.s : U; let bd = 1e9, bj = -1;
      for (let j = 0; j < V.length; j++) if (!pris.has(j)) { const d = dist(u, V[j]); if (d < bd) { bd = d; bj = j; } }
      pris.add(bj); libre += bd;
    }
    R.push([Math.min(ordre, libre * 1.08) / Math.min(n, m) + e * 0.45 / Math.max(n, 2) + g.i * 0.000006, g.k]);
  }
  return R.sort((a, b) => a[0] - b[0]).slice(0, max).map((r) => r[1]);
}
const svgTraits = (k, anime) => {
  const S = T.get(k); if (!S) return '';
  let t = 0;
  return `<svg viewBox="0 0 109 109" role="img" aria-label="Tracé de ${esc(k)}"><path d="M54.5 0V109M0 54.5H109" stroke="#d0d0d0" stroke-width=".7" stroke-dasharray="3 3"/>${S.map((s) => {
    let d = `M${s[0]}`, l = 0;
    for (let i = 1; i < s.length; i++) { const [x, y] = s[i], [a, b] = s[i - 1]; l += Math.hypot(x - a, y - b); d += i < s.length - 1 ? `Q${a} ${b} ${(a + x) / 2} ${(b + y) / 2}` : `L${x} ${y}`; }
    const del = t; t += 180 + l * 5;
    return `<path d="${d.replace(/,/g, ' ')}" fill="none" stroke="#1a1a1a" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" data-l="${Math.ceil(l + 6)}" data-del="${del}" data-dur="${Math.round(l * 5 + 60)}"/>`;
  }).join('')}</svg>`;
};
function animer(svg) {
  if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const p of svg.querySelectorAll('[data-l]')) p.animate([{ strokeDasharray: `${p.dataset.l} ${p.dataset.l * 3}`, strokeDashoffset: +p.dataset.l + 4 }, { strokeDasharray: `${p.dataset.l} ${p.dataset.l * 3}`, strokeDashoffset: 0 }], { duration: +p.dataset.dur, delay: +p.dataset.del, fill: 'backwards' });
}
// Zone de tracé au doigt
function pave(cv, fini) {
  const S = []; let cur = null; const g = cv.getContext('2d');
  cv.width = cv.height = 440;
  const dessine = () => {
    g.clearRect(0, 0, 440, 440); g.strokeStyle = '#cfcfcf'; g.lineWidth = 2; g.setLineDash([10, 10]);
    g.beginPath(); g.moveTo(220, 0); g.lineTo(220, 440); g.moveTo(0, 220); g.lineTo(440, 220); g.stroke();
    g.setLineDash([]); g.strokeStyle = '#1a1a1a'; g.lineWidth = 16; g.lineCap = g.lineJoin = 'round';
    for (const s of cur ? [...S, cur] : S) { g.beginPath(); g.moveTo(...s[0]); for (const p of s) g.lineTo(...p); g.stroke(); }
  };
  const pt = (e) => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 440, (e.clientY - b.top) / b.height * 440]; };
  cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); cur = [pt(e)]; dessine(); };
  cv.onpointermove = (e) => { if (cur) { cur.push(pt(e)); dessine(); } };
  cv.onpointerup = cv.onpointercancel = () => { if (!cur) return; if (cur.length > 1) S.push(cur); cur = null; dessine(); fini(S); };
  dessine();
  return { S, vider() { S.length = 0; dessine(); fini(S); }, annuler() { S.pop(); dessine(); fini(S); } };
}

/* ---------- Décomposition : chaque mot, puis chaque caractère ---------- */
const petit = (c) => /[ゃゅょャュョぁぃぅぇぉァィゥェォ]/.test(c);
function caracteres(t) {
  const o = [];
  for (const c of t) { if (petit(c) && o.length && estKana(o[o.length - 1])) o[o.length - 1] += c; else o.push(c); }
  return o.map((c) => {
    if (K.has(c)) return `<button class="k" data-a="fiche" data-v="${c}"><b lang="ja">${c}</b>${esc(K.get(c).fr.split(', ').slice(0, 2).join(', '))}</button>`;
    if (!estKana(c[0])) return '';
    const r = c === 'ー' ? 'voyelle longue' : /^[っッ]$/.test(c) ? 'consonne doublée' : rom(romaji(c));
    return `<button data-a="fiche" data-v="${c}"><b lang="ja">${c}</b>${r}</button>`;
  }).join('');
}
const decomp = (segs) => `<div class="dec">${segs.filter((s) => s.m).map((s) => `<div><strong lang="ja">${esc(s.t)}</strong><span>${esc(s.m)}<small>${s.k !== s.t ? ja(s.k) : ''}${rom((s.k !== s.t ? ', ' : '') + romSeg(s))}</small></span><div class="car">${caracteres(s.t)}</div></div>`).join('')}</div>`;
const ecoute = (t) => `<button class="bt p" data-a="dire" data-v="${esc(t)}">Écouter</button>`;

/* ---------- Exercices ---------- */
let ex = null; // exercice affiché : { type, ..., suite(ok) }
const tete = (t, d) => `<div class="ligne"><h1>${t}</h1><b>${d || ''}</b></div>`;

const romPhrase = (S) => rom(S.map(romSeg).join(' ').replace(/ 。/g, '.').replace(/ 、/g, ','), 'p');
function lecture(l, info, filtres, suite) {
  ex = { suite, id: l.id };
  const kana = l.segs.map((s) => s.k || s.t).join('');
  vue.innerHTML = `<div class="tete" style="padding-bottom:14px">${tete('Lire', info)}${filtres || ''}</div>
  <div class="scene ${l.cat}"><div class="obj" lang="ja">${l.segs.map((s) => `<span>${esc(s.t)}</span>`).join('<wbr>')}</div></div>
  <div class="corps" id="bas"><p>Lis à voix haute et devine le sens. Puis vérifie.</p><button class="bt n" data-a="montrer">Vérifier</button></div>`;
  ex.montrer = () => {
    $('#bas').innerHTML = `<div><p class="kana">${ja(kana)}</p>${romPhrase(l.segs)}<p class="sens">${esc(l.fr)}</p></div>
    <div class="deux"><button class="bt" data-a="non">À revoir</button><button class="bt r" data-a="oui">Je l’ai lu</button></div>
    <div class="ligne"><h2>Mot par mot</h2>${ecoute(l.jp)}</div>${decomp(l.segs)}`;
  };
}
function mot(m, info, suite) {
  ex = { suite, id: m.id };
  vue.innerHTML = `<div class="tete">${tete('Vocabulaire', info)}<div class="verbe" lang="ja" style="text-align:center;padding:26px 0">${esc(m.t)}</div></div>
  <div class="corps" id="bas"><p>Comment ça se lit, et qu’est-ce que ça veut dire ?</p><button class="bt n" data-a="montrer">Vérifier</button></div>`;
  ex.montrer = () => {
    $('#bas').innerHTML = `<div><p class="kana">${ja(m.k)}${rom(', ' + romaji(m.k))}</p><p class="sens">${esc(m.m)}</p></div>
    <div class="deux"><button class="bt" data-a="non">À revoir</button><button class="bt r" data-a="oui">Je le savais</button></div>
    <div class="ligne"><h2>Caractère par caractère</h2>${ecoute(m.k)}</div><div class="car">${caracteres(m.t)}</div>
    ${m.src ? `<div><h2>Vu dans</h2><p style="font-size:21px;font-weight:700">${ja(m.src.jp)}</p><p>${esc(m.src.fr)}</p></div>` : `<p>Mot de la leçon « ${mixte(m.lecon.titre)} ».</p>`}`;
  };
}
const recents = [];
function verbe(f, info, suite) {
  const q = question(f, recents), x = q.x, F = FORMES[f], s = M.srs['V:' + f], debut = !s || s.b < 1;
  recents.push(q.p); if (recents.length > 40) recents.shift();
  ex = { suite, id: 'V:' + f };
  const phrase = (r) => q.avant.map((a) => esc(a.t)).join('') + `<u>${r}</u>` + q.apres.map((a) => esc(a.t)).join('') + '。';
  vue.innerHTML = `<div class="tete rouge">${tete('Verbes', info)}<div class="ligne" style="align-items:center"><div><div class="verbe" lang="ja">${esc(x.v)}</div>${ja(x.k)}${rom(', ' + romaji(x.k))}, ${esc(x.fr)}</div><div class="forme">${mixte(F.nom)}</div></div></div>
  <div class="corps"><p><b>Complète la phrase.</b> ${mixte(F.d)}</p>${debut ? `<p class="aide">${mixte(q.regle)}</p>` : '<div id="ind"><button class="bt p" data-a="indice">Voir un indice</button></div>'}
  <p class="phrase" lang="ja" id="ph">${phrase('？')}</p>
  <div class="deux rep">${q.opts.map((o) => `<button data-a="choix" data-v="${esc(o)}" lang="ja">${esc(o)}</button>`).join('')}</div><div class="corps" id="bas" style="padding:0" aria-live="polite"></div></div>`;
  ex.indice = () => { $('#ind').outerHTML = `<p class="aide">${mixte(q.regle)}</p>`; };
  ex.choix = (v) => {
    if (ex.fait) return; ex.fait = true;
    const ok = v === q.ok; ex.ok = ok;
    $('#ph').innerHTML = phrase(esc(q.ok)); if ($('#ind')) $('#ind').remove(); const ai = $('.aide'); if (ai) ai.remove();
    marquer(q.ok, v);
    const segs = [...q.avant, { t: q.ok, k: q.kana, m: `${x.fr} (${F.nom.toLowerCase()})` }, ...q.apres];
    $('#bas').innerHTML = `<div class="verdict"><b>${ok ? 'Juste.' : 'Raté, elle reviendra bientôt.'}</b><p class="sens">${esc(q.fr)}</p><p class="kana">${ja(segs.map((a) => a.k || a.t).join('') + '。')}</p>${romPhrase(segs)}<p>${mixte(q.regle)}</p></div>
    <button class="bt n" data-a="suivant">Suivant</button>${ok ? '' : `<button class="bt" data-a="aide" data-v="${LECON_FORME[f]}">Revoir la leçon</button>`}<div class="ligne"><h2>Mot par mot</h2>${ecoute(segs.map((a) => a.t).join(''))}</div>${decomp(segs)}`;
    $('#bas .bt.n').scrollIntoView({ block: 'nearest' });
  };
}
function marquer(bon, v) {
  for (const b of vue.querySelectorAll('.rep button')) {
    b.disabled = true;
    if (b.dataset.v === bon) { b.className = 'ok'; b.insertAdjacentHTML('beforeend', '<small lang="fr">Bonne réponse</small>'); }
    else if (b.dataset.v === v) { b.className = 'non'; b.insertAdjacentHTML('beforeend', '<small lang="fr">Ton choix</small>'); }
  }
}

/* ---------- Écoute ---------- */
const jpDe = (S) => S.map((s) => s.t).join(''), kanaDe = (S) => S.map((s) => s.k || s.t).join('');
const choisir = (ok, pool, n = 3) => { const v = new Set([ok]), o = [ok]; for (const x of pool) { if (o.length > n) break; if (!v.has(x)) { v.add(x); o.push(x); } } return melange(o); };
function itEcoute(id) {
  const c = id.slice(2);
  if (id[0] === 'M') { const m = MOTS.find((y) => y.id === id); return { id, son: m.k, segs: [m], fr: m.m, pool: melange(MOTS.filter((y) => y.k !== m.k)).map((y) => y.m) }; }
  if (id[0] === 'V') {
    const libres = PHRASES.filter((y) => y.f === c && !recents.includes(y)), p = hasard(libres.length ? libres : PHRASES.filter((y) => y.f === c)); recents.push(p);
    const segs = [...p.avant, { t: conj(p.x.v, p.x.g, c), k: conj(p.x.k, p.x.g, c, true), m: `${p.x.fr} (${FORMES[c].nom.toLowerCase()})` }, ...p.apres];
    // d'abord d'autres phrases avec le même verbe : c'est la terminaison qu'il faut entendre
    return { id, son: texteSon(segs), segs, fr: p.fr, pool: [...melange(PHRASES.filter((y) => y.x === p.x)).slice(0, 2), ...melange(PHRASES)].map((y) => y.fr), sansNote: 1 };
  }
  const T = id[0] === 'P' ? PHRASES_VOYAGE : LECTURES, l = T.find((y) => y.id === id);
  return { id, son: texteSon(l.segs), segs: l.segs, fr: l.fr, pool: melange(T).map((y) => y.fr) };
}
const btSon = (s) => `<div class="son"><button class="hp" data-a="dire" data-v="${esc(s)}" aria-label="Écouter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><button class="bt p" data-a="dire" data-v="${esc(s)}" data-lent="1">Plus lentement</button></div>`;
function ecouteEx(it, info, suite, filtres) {
  ex = { suite, id: it.id };
  vue.innerHTML = `<div class="tete bleu">${tete('Écouter', info)}${filtres || ''}${btSon(it.son)}</div><div class="corps"><p><b>Écoute, puis choisis le sens.</b></p><div class="rep un">${choisir(it.fr, it.pool).map((o) => `<button data-a="choix" data-v="${esc(o)}">${mixte(o)}</button>`).join('')}</div><div class="corps" id="bas" style="padding:0" aria-live="polite"><button class="bt p" data-a="muet">Je n’entends rien</button></div></div>`;
  ex.muet = () => { $('#bas').innerHTML = `<p class="aide">Vérifie le volume. Si rien ne sort, installe la voix japonaise : réglages Android, « synthèse vocale ». En attendant, voici le texte.</p><p class="phrase">${ja(kanaDe(it.segs))}</p><button class="bt p" data-a="sansecoute">Désactiver les exercices d’écoute</button>`; };
  ex.choix = (v) => {
    if (ex.fait) return; ex.fait = true; const ok = v === it.fr; ex.ok = ok; marquer(it.fr, v);
    $('#bas').innerHTML = `<div class="verdict"><b>${ok ? 'Juste.' : 'Raté.'}</b><p class="phrase">${ja(jpDe(it.segs))}</p><p class="kana">${ja(kanaDe(it.segs))}</p>${romPhrase(it.segs)}<p>${mixte(it.fr)}</p></div><button class="bt n" data-a="suivant">Suivant</button>${decomp(it.segs)}`;
    $('#bas .bt.n').scrollIntoView({ block: 'nearest' });
  };
  if (sansVoix()) ex.muet(); else dire(it.son);
}
const peutEcouter = () => M.ecoute && !sansVoix();

/* ---------- Duels : caractères qui se ressemblent, et éléments ---------- */
const sensDuel = (d, c) => (d.ex.match(new RegExp(c + ' \\(([^)]+)\\)')) || [])[1];
const ELEM = Object.fromEntries(ELEMENTS.map((e) => [e.f[0], e]));
const lignesDuel = (d) => `<div class="duel">${d.c.map((c) => `<button data-a="fiche" data-v="${c}"><b lang="ja">${c}</b>${mixte(sensDuel(d, c))}</button>`).join('')}</div>`;
function duel(id, info, suite) {
  const elem = id.startsWith('X:'); ex = { suite, id };
  let q, grand, ops, bon, exp;
  if (elem) {
    const e = ELEM[id.slice(2)], k = hasard(e.ex);
    q = `Un élément te met sur la piste. De quoi parle sans doute ce kanji ?`; grand = k; bon = e.sens; ops = choisir(e.sens, melange(ELEMENTS).filter((y) => !y.ex.includes(k)).map((y) => y.sens));
    exp = `<p>${ja(e.f[0])} évoque ${esc(e.sens)}. ${ja(k)} : ${esc(K.get(k).fr)}.</p><p class="pt">C’est un indice, pas une règle : certains kanji ont changé de sens avec le temps.</p><h2>Avec le même élément</h2><div class="duel">${e.ex.map((c) => `<button data-a="fiche" data-v="${c}"><b lang="ja">${c}</b>${esc(K.get(c).fr.split(', ')[0])}</button>`).join('')}</div>`;
  } else {
    const d = DUELS.find((y) => y.id === id), c = hasard(d.c), inv = !d.kana && Math.random() < 0.4; exp = `<p>${mixte(d.ex)}</p>${lignesDuel(d)}`;
    if (inv) { q = 'Que veut dire ce kanji ?'; grand = c; bon = sensDuel(d, c); ops = melange(d.c.map((y) => sensDuel(d, y))); }
    else { q = d.kana ? `Lequel se lit « ${sensDuel(d, c)} » ?` : `Lequel veut dire « ${sensDuel(d, c)} » ?`; bon = c; ops = melange(d.c); }
  }
  vue.innerHTML = `<div class="tete">${tete('Duels', info)}<p class="sens">${mixte(q)}</p>${grand ? `<div class="verbe" lang="ja" style="text-align:center;font-size:96px">${grand}</div>` : ''}</div><div class="corps"><div class="rep ${grand ? 'un' : 'deux gros4'}">${ops.map((o) => `<button data-a="choix" data-v="${esc(o)}">${mixte(o)}</button>`).join('')}</div><div class="corps" id="bas" style="padding:0" aria-live="polite"></div></div>`;
  ex.choix = (v) => {
    if (ex.fait) return; ex.fait = true; const ok = v === bon; ex.ok = ok; marquer(bon, v);
    $('#bas').innerHTML = `<div class="verdict"><b>${ok ? 'Juste.' : 'Raté.'}</b></div>${exp}<button class="bt n" data-a="suivant">Suivant</button>`; $('#bas .bt.n').scrollIntoView({ block: 'nearest' });
  };
}
const suiteEx = (n, titre, refaire, pose) => { // petite série générique
  let i = 0, bon = 0;
  const tour = () => {
    vue.scrollTop = 0;
    if (i >= n) { ex = null; prevue = null; vue.innerHTML = `<div class="tete"><h1>${titre}</h1><p><b class="gros">${bon} sur ${n}</b>réponses justes</p></div><div class="corps"><button class="bt r" data-a="${refaire}">Refaire une série</button><a class="bt" href="${location.hash || '#accueil'}" data-a="aller">Retour</a></div>`; return; }
    pose(i, `${i + 1} sur ${n}`, (ok) => { if (ok) bon++; i++; tour(); });
  };
  tour();
};
function serieDuels() {
  const tri = (L) => melange(L).sort((a, b) => ((M.srs[a] || {}).b || 0) - ((M.srs[b] || {}).b || 0));
  const D = tri(DUELS.map((d) => d.id)).slice(0, 5), X = tri(ELEMENTS.map((e) => 'X:' + e.f[0])).slice(0, 3), Q = melange([...D, ...X]);
  suiteEx(Q.length, 'Duels finis', 'duels', (i, info, fin) => duel(Q[i], info, (ok) => { noter(Q[i], ok); fin(ok); }));
}

/* ---------- Mode avancé : écrire la lecture ---------- */
const norme = (s) => { s = s.trim().toLowerCase().replace(/[\s'’.\-。]/g, '').replace(/ā/g, 'aa').replace(/ī/g, 'ii').replace(/ū/g, 'uu').replace(/ē/g, 'ee').replace(/ō/g, 'ou'); return /^[a-z]+$/.test(s) ? romaji(versKana(s) || '') || s : romaji(s); };
function serieEcrire() {
  const vus = MOTS.filter((m) => /[\u3400-\u9fff]/.test(m.t) && (M.srs[m.id] || (m.lecon && faite(m.lecon.id)))), Q = melange(vus.length >= 8 ? vus : MOTS.filter((m) => /[\u3400-\u9fff]/.test(m.t))).slice(0, 8);
  suiteEx(Q.length, 'Série avancée finie', 'ecrire', (i, info, fin) => {
    const m = Q[i]; ex = { suite: (ok) => { noter(m.id, ok); fin(ok); } };
    vue.innerHTML = `<div class="tete noir">${tete('Avancé', info)}<div class="verbe" lang="ja" style="text-align:center;padding:16px 0">${esc(m.t)}</div><p style="text-align:center">${esc(m.m)}</p></div><form class="corps" id="saisie"><label for="rep"><b>Écris comment ça se lit</b>, en kana ou en lettres latines.</label><input id="rep" class="champ" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="bt n">Valider</button><div id="bas" class="corps" style="padding:0" aria-live="polite"></div></form>`;
    $('#saisie').onsubmit = (e) => {
      e.preventDefault(); if (ex.fait) return; const v = $('#rep').value; if (!v.trim()) return;
      const ok = MOTS.some((y) => y.t === m.t && norme(v) === norme(y.k)); ex.fait = true; ex.ok = ok; $('#rep').readOnly = true; $('#saisie>.bt').remove();
      $('#bas').innerHTML = `<div class="verdict"><b>${ok ? 'Juste.' : 'Raté.'}</b><p class="phrase">${ja(m.k)}</p>${rom(romaji(m.k), 'p')}</div><button type="button" class="bt n" data-a="suivant">Suivant</button>${ecoute(m.k)}<div class="car">${caracteres(m.t)}</div>`;
    };
    $('#rep').focus();
  });
}

/* ---------- Voyage ---------- */
const LIEU = Object.fromEntries(LIEUX.map((l) => [l.id, l]));
const segHTML = (S) => S.map((s) => (s.trou ? `<mark>${esc(s.t)}</mark>` : esc(s.t))).join('');
function cartePhrase(l, n, i) {
  const p = l.phrases[n], f = phraseVoyage(p, i);
  return `<p class="phrase" lang="ja">${segHTML(f.segs)}</p><p class="kana">${ja(kanaDe(f.segs))}</p>${romPhrase(f.segs)}<p>${esc(f.fr)}</p>${p.choix ? `<div class="choixv" role="group" aria-label="Change un mot">${p.choix.map((c, j) => `<button data-a="brique" data-l="${l.id}" data-n="${n}" data-i="${j}" aria-pressed="${i === j}">${ja(c.t)} <small>${esc(c.m)}</small></button>`).join('')}</div>` : ''}<div class="deux"><button class="bt p" data-a="dire" data-v="${esc(texteSon(f.segs))}">Écouter</button><button class="bt p j" data-a="montrer2" data-v="${esc(f.segs.map((s) => s.t).join('\u200b'))}" data-f="${esc(f.fr)}">Montrer</button></div>`;
}
function scene(id) {
  const l = LIEU[id]; let i = 0, bon = 0;
  const pose = () => {
    vue.scrollTop = 0;
    if (i >= l.pas.length) {
      const tout = bon === l.pas.length; ex = null; if (tout) { M.tampons[id] = jour(); garder(); prevue = null; }
      vue.innerHTML = `<div class="tete"><h1>${tout ? 'Tampon gagné' : 'Presque'}</h1>${tout ? `<div class="tampon plein" lang="ja" style="margin:auto">${l.tampon}</div>` : `<p><b class="gros">${bon} sur ${l.pas.length}</b>bonnes répliques</p>`}</div><div class="corps"><p>${tout ? 'Les phrases de ce lieu entrent maintenant dans ta séance du jour.' : 'Il faut un sans-faute pour gagner le tampon. Relis les phrases et retente.'}</p>${tout ? '' : `<button class="bt r" data-a="scene" data-v="${id}">Rejouer la scène</button>`}<a class="bt" href="#lieu-${id}" data-a="aller">Revoir les phrases</a><a class="bt" href="#voyage">Tous les lieux</a></div>`; return;
    }
    const p = l.pas[i], R = p.rep.map(phraseRef), bonne = R[0].jp, son = texteSon(p.segs);
    ex = { suite() { i++; pose(); } };
    vue.innerHTML = `<div class="tete bleu">${tete(l.titre, `${i + 1} sur ${l.pas.length}`)}</div><div class="corps"><p>On te dit :</p><div class="bulle">${btSon(son)}<div id="dit"><button class="bt p" data-a="lirebulle">Lire la phrase</button></div></div><div class="mission"><span>À toi</span><b>${esc(p.but)}</b></div><div class="rep un">${melange(R).map((x) => `<button data-a="choix" data-v="${esc(x.jp)}" lang="ja">${esc(x.jp)}<small lang="ja">${esc(kanaDe(x.segs))}</small></button>`).join('')}</div><div class="corps" id="bas" style="padding:0" aria-live="polite"></div></div>`;
    const bulle = (fr) => { $('#dit').innerHTML = `<p class="phrase">${ja(jpDe(p.segs))}</p><p class="kana">${ja(kanaDe(p.segs))}</p>${romPhrase(p.segs)}${fr ? `<p>${esc(p.fr)}</p>` : ''}`; };
    ex.lirebulle = () => bulle(false);
    ex.choix = (v) => {
      if (ex.fait) return; ex.fait = true; const ok = v === bonne; if (ok) bon++; bulle(true); marquer(bonne, v);
      $('#bas').innerHTML = `<div class="verdict"><b>${ok ? 'Bien répondu.' : 'Pas la bonne réplique.'}</b></div><div class="dec">${R.map((x) => `<div><strong lang="ja" style="font-size:19px">${esc(x.jp)}</strong><span>${esc(x.fr)}</span></div>`).join('')}</div><button class="bt n" data-a="suivant">Suivant</button>`;
      $('#bas .bt.n').scrollIntoView({ block: 'nearest' }); if (ok) dire(texteSon(R[0].segs));
    };
    if (sansVoix()) bulle(false); else dire(son);
  };
  pose();
}

/* ---------- Leçons ---------- */
const ligneLecon = (l) => `<a href="#lecon-${l.id}" class="${faite(l.id) ? 'faite' : ''}"><i aria-hidden="true">${faite(l.id) ? '✓' : ''}</i><span>${mixte(l.titre)}${faite(l.id) ? '<small>Faite</small>' : ''}</span></a>`;
const faite = (id) => id in M.lecons, suivante = () => { for (const e of PARCOURS) for (const id of e.lecons) if (!faite(id)) return LECON[id]; };
// Une étape sans leçon (les kana) se coche à la main ; les autres se cochent toutes seules
const etapeFaite = (e) => e.lecons.length ? e.lecons.every(faite) : !!M.etapes[e.id], etapeEnCours = () => PARCOURS.find((e) => !etapeFaite(e));
const mots = (L) => `<div class="mots">${L.map((m) => `<button data-a="dire" data-v="${esc(m.k)}"><b lang="ja">${esc(m.t)}</b><span>${esc(m.m)}<small>${m.k !== m.t ? ja(m.k) : ''}${rom((m.k !== m.t ? ', ' : '') + romaji(m.k))}</small></span></button>`).join('')}</div><p class="pt">Touche un mot pour l’entendre.</p>`;
const coursHTML = (l) => l.corps.map((c) => c.c === 'T' ? `<p>${mixte(c.t)}</p>` : c.c === '!' ? `<p class="piege"><b>Piège</b> ${mixte(c.t)}</p>` : c.c === 'E'
  ? `<div class="exemple"><p class="phrase" lang="ja">${c.segs.map((s) => esc(s.t)).join('<wbr>')}</p><p class="kana">${ja(c.segs.map((s) => s.k || s.t).join(''))}</p>${romPhrase(c.segs)}<p>${mixte(c.fr)}</p><details><summary>Mot par mot</summary>${decomp(c.segs)}${ecoute(c.segs.map((s) => s.t).join(''))}</details></div>` : mots(l.mots)).join('')
  || mots(l.mots);
const nf = (n) => n.toLocaleString('fr-FR').replace(/\s/g, '\u00a0');
const alea = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const qcm = (q, ok, faux, exp, grand) => ({ q, ok, opts: melange([ok, ...[...new Set(faux)].filter((x) => x !== ok).slice(0, 3)]), ex: exp, grand });
const JOURS = { 1: 'ついたち', 2: 'ふつか', 3: 'みっか', 4: 'よっか', 5: 'いつか', 6: 'むいか', 7: 'なのか', 8: 'ようか', 9: 'ここのか', 10: 'とおか', 14: 'じゅうよっか', 20: 'はつか', 24: 'にじゅうよっか' };
const jourK = (d) => JOURS[d] || nombre(d).k.replace(/なな$/, 'しち').replace(/きゅう$/, 'く') + 'にち', moisK = (m) => ({ 4: 'し', 7: 'しち', 9: 'く' }[m] || nombre(m).k) + 'がつ';
const heureJP = (o) => { // « 14 h 30 » : 午後二時半. Midi et minuit à part, pour ne pas prêter à confusion
  const [H, D] = o.split(' h').map((x) => x.trim()), h = +H, half = D ? ['半', 'はん'] : ['', ''], hh = h % 12;
  if (h === 12) return ['十二時' + half[0], 'じゅうにじ' + half[1]];
  if (!h) return ['午前零時' + half[0], 'ごぜんれいじ' + half[1]];
  return [`${h > 12 ? '午後' : '午前'}${nombre(hh).t}時${half[0]}`, `${h > 12 ? 'ごご' : 'ごぜん'}${HK[hh]}じ${half[1]}`];
};
const GEN = {
  nombre(yen) {
    const n = yen ? alea(3, 98) * 50 : hasard([alea(11, 99), alea(1, 9) * 100, alea(101, 999), alea(1, 9) * 1000 + alea(0, 9) * 100, alea(1, 9) * 10000]), x = nombre(n), s = String(n), f = [];
    for (let i = 0; i < 12; i++) { const d = s.split(''), j = alea(0, d.length - 1); d[j] = String(alea(j ? 0 : 1, 9)); f.push(+d.join('')); }
    f.unshift(n * 10, n > 99 ? Math.round(n / 10) : n + 10);
    const u = yen ? ' yens' : '';
    return { ...qcm(x.t + (yen ? '円' : ''), nf(n) + u, melange(f).map((y) => nf(y) + u), `${x.t}${yen ? '円' : ''} se lit ${x.k}${yen ? 'えん' : ''}.`, 1), jp: (o) => { const v = +o.replace(/\D/g, ''), w = v < 1e5 ? nombre(v) : nombre(v / 1e4), y = v < 1e5 ? w : { t: w.t + '万', k: w.k + 'まん' }; // au-delà de 99 999, seulement des multiples de 10 000
      return [y.t + (yen ? '円' : ''), y.k + (yen ? 'えん' : '')]; } };
  },
  prix: () => GEN.nombre(true),
  heure() {
    const h = alea(1, 11), pm = Math.random() < 0.5, d = Math.random() < 0.5, e = (H, D) => `${(H + 24) % 24} h${D ? ' 30' : ''}`, H = h + (pm ? 12 : 0);
    const q = qcm(`${pm ? '午後' : '午前'}${nombre(h).t}時${d ? '半' : ''}`, e(H, d), melange([e(H + 12, d), e(H, !d), e(H + 1, d)]), `Se lit ${pm ? 'ごご' : 'ごぜん'}${HK[h]}じ${d ? 'はん' : ''}. ${pm ? '午後 : après-midi, donc + 12.' : '午前 : le matin.'}`, 1);
    return { ...q, jp: heureJP };
  },
  date() {
    const m = alea(1, 12), d = alea(1, 28), e = (D, X) => `${D === 1 ? '1er' : D} ${MOIS[X]}`, k = jourK(d), a = m % 12 + 1;
    const q = qcm(`${nombre(m).t}月${nombre(d).t}日`, e(d, m), melange([e(d, a), e(d % 28 + 1, m), e(d % 28 + 1, a), e(m, d <= 12 ? d : a)]), `Se lit ${moisK(m)}${k}.`, 1);
    return { ...q, jp: (o) => { const [D, X] = o.split(' '), j = parseInt(D, 10), n = MOIS.indexOf(X); return [`${nombre(n).t}月${nombre(j).t}日`, moisK(n) + jourK(j)]; } };
  },
  groupe() {
    const x = hasard(VERBES), n = ['', 'Groupe 1', 'Groupe 2', 'Groupe 3'], pi = x.g === 1 && /[いきしちにひみりえけせてねへめれ]る$/.test(x.k);
    return { q: x.v, sous: `${x.k}, ${x.fr}`, ok: n[x.g], opts: n.slice(1), grand: 1, ex: `${pi ? 'Piège : il ressemble au groupe 2, mais c’est un groupe 1. ' : ''}Forme polie : ${conj(x.v, x.g, 'poli')}.` };
  }
};
function questions(l) {
  const Q = l.q.map((q) => ({ ...q, opts: melange(q.opts), jp: (o) => (AUTRES[q.q] || {})[o] }));
  const mot = (o) => { const y = l.mots.find((z) => z.m === o); return y && [y.t, y.k]; }, sens = (o) => { const y = l.mots.find((z) => z.t === o); return y && [y.k, '', y.m]; };
  if (l.gen) { const vus = new Set(); for (let i = 0; i < 80 && vus.size < 6; i++) { const q = GEN[l.gen](); if (!vus.has(q.q) && q.opts.length > 2) { vus.add(q.q); Q.push(q); } } }
  else if (l.mots.length) for (const [i, m] of melange(l.mots).slice(0, l.q.length ? 5 : 8).entries()) {
    const a = melange(l.mots.filter((y) => y !== m)), fin = `${m.t}${m.k !== m.t ? ` se lit ${m.k}` : ''} : ${m.m}.`;
    if (i % 3 === 2 && peutEcouter()) Q.push({ q: 'Que veut dire ce mot ?', son: m.k, ok: m.m, opts: choisir(m.m, a.filter((y) => y.k !== m.k).map((y) => y.m)), ex: fin, jp: mot });
    else Q.push(i % 2 ? { ...qcm(`Comment dit-on « ${m.m} » ?`, m.t, a.map((y) => y.t), fin), jp: sens } : { ...qcm(m.t, m.m, a.map((y) => y.m), fin, 1), jp: mot });
  }
  return Q;
}
function quiz(l) {
  const Q = questions(l); let i = 0, bon = 0;
  const pose = () => {
    if (i >= Q.length) return finLecon(l, bon, Q.length);
    const q = Q[i];
    ex = { suite() { i++; pose(); } };
    vue.innerHTML = `<div class="tete">${tete('Questions', `${i + 1} sur ${Q.length}`)}${q.grand ? `<div class="verbe" lang="ja" style="text-align:center;padding:14px 0">${esc(q.q)}</div>${q.sous ? `<p style="text-align:center">${mixte(q.sous)}</p>` : ''}` : `<p class="sens">${mixte(q.q)}</p>`}${q.son ? btSon(q.son) : ''}</div>
    <div class="corps"><p>${q.grand ? (l.gen === 'groupe' ? 'À quel groupe appartient ce verbe ?' : 'Qu’est-ce que ça veut dire ?') : 'Choisis la bonne réponse.'}</p><div class="rep un">${q.opts.map((o) => `<button data-a="choix" data-v="${esc(o)}">${mixte(o)}</button>`).join('')}</div><div class="corps" id="bas" style="padding:0" aria-live="polite"></div></div>`;
    ex.choix = (v) => {
      if (ex.fait) return; ex.fait = true; const ok = v === q.ok; if (ok) bon++;
      // Le japonais de chaque proposition, y compris les mauvaises
      for (const b of vue.querySelectorAll('.rep button')) { const j = q.jp && q.jp(b.dataset.v); if (j) b.insertAdjacentHTML('beforeend', `<small class="autre">${ja(j[0])}${j[1] && j[1] !== j[0] ? ` (${ja(j[1])})` : ''}${rom(', ' + romaji(j[1] || j[0]))}${j[2] ? ` : ${esc(j[2])}` : ''}</small>`); }
      marquer(q.ok, v);
      $('#bas').innerHTML = `<div class="verdict"><b>${ok ? 'Juste.' : 'Raté.'}</b><p>${mixte(q.ex)}</p></div><button class="bt n" data-a="suivant">Suivant</button>`;
      $('#bas .bt.n').scrollIntoView({ block: 'nearest' });
    };
    vue.scrollTop = 0; if (q.son) dire(q.son);
  };
  pose();
}
const btForme = (f) => `<button class="bt" data-a="serie" data-v="${f}">${mixte('5 phrases : ' + FORMES[f].nom)}</button>`;
function finLecon(l, bon, sur) {
  ex = null; M.lecons[l.id] = jour(); garder(); prevue = null;
  const s = suivante();
  vue.innerHTML = `<div class="tete"><h1>Leçon terminée</h1><p><b class="gros">${bon} sur ${sur}</b>réponses justes</p></div><div class="corps">${bon < sur * 0.6 ? '<p>Relis la leçon avant de continuer, c’est normal au début.</p>' : ''}
  ${l.formes.length ? `<h2>Entraîne-toi</h2>${l.formes.map(btForme).join('')}<p class="pt">Ces formes entrent maintenant dans ta séance du jour.</p>` : l.mots.length ? '<p>Ces mots entrent maintenant dans ta séance du jour.</p>' : ''}
  ${s ? `<a class="bt r" href="#lecon-${s.id}">Leçon suivante</a><p>${mixte(s.titre)}</p>` : '<p>Tu as fait toutes les leçons.</p>'}<button class="bt" data-a="quiz" data-v="${l.id}">Refaire les questions</button><a class="bt" href="#apprendre">Toutes les leçons</a></div>`;
  vue.scrollTop = 0;
}
function serie(F, n) {
  let i = 0, bon = 0;
  const pose = () => {
    if (i >= n) {
      ex = null; prevue = null;
      vue.innerHTML = `<div class="tete"><h1>Série finie</h1><p><b class="gros">${bon} sur ${n}</b>réponses justes</p></div><div class="corps"><button class="bt r" data-a="serie" data-v="${F.join()}">Refaire une série</button>${F.length === 1 ? `<a class="bt" href="#lecon-${LECON_FORME[F[0]]}" data-a="aller">Revoir la leçon</a>` : ''}<a class="bt" href="#apprendre" data-a="aller">Toutes les leçons</a></div>`;
      return;
    }
    const f = F.length > 1 ? hasard(F) : F[0];
    vue.scrollTop = 0;
    const fin = (ok, note) => { if (note) noter('V:' + f, ok); if (ok) bon++; i++; pose(); };
    if (i % 2 && peutEcouter()) ecouteEx(itEcoute('V:' + f), `${i + 1} sur ${n}`, (ok) => fin(ok, false)); else verbe(f, `${i + 1} sur ${n}`, (ok) => fin(ok, true));
  };
  pose();
}
function tracer(k, info, suite) {
  const x = K.get(k); if (!x) return suite(null);
  ex = { suite, id: 'K:' + k };
  vue.innerHTML = `<div class="tete">${tete('Tracer', info)}<div><p class="sens">${esc(x.fr)}</p><p>${ja([...x.kun.slice(0, 2), ...x.on.slice(0, 2)].join('、'))}, ${x.n} traits</p></div>
  <div class="pave" id="zone"><canvas aria-label="Trace le kanji ici"></canvas><div><button class="bt p" data-a="annuler">Annuler un trait</button><button class="bt p" data-a="vider">Effacer</button></div></div></div>
  <div class="corps" id="bas"><p>Trace-le de mémoire. Si tu bloques, vérifie directement.</p><button class="bt n" data-a="montrer">Vérifier</button></div>`;
  const p = pave($('canvas'), () => {}); ex.pave = p;
  ex.montrer = () => {
    const S = p.S, vu = S.length ? reconnaitre(S, 5).includes(k) : false;
    const av = !S.length ? 'Voici le modèle.' : vu ? 'Reconnu.' : 'Pas reconnu. Compare avec le modèle.';
    const nb = S.length && S.length !== x.n ? ` Tu as fait ${S.length} trait${S.length > 1 ? 's' : ''}, il en faut ${x.n}.` : '';
    $('#zone>div').innerHTML = `<div class="trace" style="width:100%">${svgTraits(k)}</div>`; animer($('#zone svg'));
    $('#zone canvas').style.pointerEvents = 'none';
    $('#bas').innerHTML = `<div class="verdict"><b>${av}</b><span>${nb}</span></div><div class="deux"><button class="bt" data-a="non">À revoir</button><button class="bt r" data-a="oui">Je l’avais</button></div><button class="bt" data-a="fiche" data-v="${k}">Voir la fiche</button>`;
  };
}

/* ---------- Séance du jour ---------- */
// Une forme entre dans la séance quand sa leçon est faite
const formesOuvertes = () => Object.keys(FORMES).filter((f) => faite(LECON_FORME[f]) || M.srs['V:' + f]);
// Les mots des leçons aussi
for (const l of LECONS) for (const m of l.mots) {
  const d = MOTS.find((y) => y.t === m.t && y.k === m.k);
  if (!d) MOTS.push({ id: MOTS.some((y) => y.t === m.t) ? `M:${m.t}/${m.k}` : 'M:' + m.t, ...m, lecon: l });
}
const kanjiPerso = () => M.perso.filter((k) => K.has(k));
// Une séance équilibrée : à peu près autant de questions à lire que de questions à écouter
function composer() {
  const prend = (ids, n, neufs) => { const d = melange(ids.filter(du)).slice(0, n); return [...d, ...melange(ids.filter((i) => !M.srs[i])).slice(0, Math.min(neufs, n - d.length))]; };
  const lieux = PHRASES_VOYAGE.filter((p) => p.lieu in M.tampons).map((p) => p.id), oreille = peutEcouter();
  const base = [...prend(LECTURES.map((l) => l.id), 4, 2), ...prend(lieux, 3, 2), ...prend(MOTS.filter((m) => !m.lecon || faite(m.lecon.id)).map((m) => m.id), 6, 3)];
  const formes = prend(formesOuvertes().map((f) => 'V:' + f), 4, 4);
  const autres = [...prend(kanjiPerso().map((k) => 'K:' + k), 4, 3), ...melange(Object.keys(M.srs).filter((i) => /^[DX]:/.test(i) && du(i))).slice(0, 2)].map((id) => ({ id, m: 'l' }));
  if (!oreille) return melange([...base, ...formes].map((id) => ({ id, m: 'l' })).concat(autres));
  const neufs = base.filter((i) => !M.srs[i]), vus = base.filter((i) => M.srs[i]);
  // un élément nouveau se lit d'abord, puis revient à l'oreille
  const q = [...neufs, ...formes].flatMap((id) => [{ id, m: 'l' }, { id, m: 'e' }]).concat(autres);
  let ecart = autres.length;
  for (const id of melange(vus)) { const m = ecart > 0 || (!ecart && Math.random() < 0.5) ? 'e' : 'l'; q.push({ id, m }); ecart += m === 'l' ? 1 : -1; }
  const r = melange(q), lu = new Set();
  for (const x of r) if (neufs.includes(x.id) || formes.includes(x.id)) { x.m = lu.has(x.id) ? 'e' : 'l'; lu.add(x.id); }
  return r;
}
let prevue = null, seance = null;
function jouer() {
  if (!seance.q.length) return bilan();
  const tache = seance.q[0], id = tache.id, info = `${seance.fait + 1} sur ${seance.fait + seance.q.length}`, c = id.slice(2);
  const suite = (ok) => {
    seance.q.shift();
    if (ok !== null) { if (!(tache.m === 'e' && id[0] === 'V')) noter(id, ok); seance.fait++; ok ? seance.ok++ : 0; if (!ok && !tache.bis) { if (!seance.rate.includes(id)) seance.rate.push(id); seance.q.push({ ...tache, bis: 1 }); } }
    jouer();
  };
  if (tache.m === 'e') ecouteEx(itEcoute(id), info, suite);
  else if (/^[DX]/.test(id)) duel(id, info, suite);
  else if (id[0] === 'P') lecture(PHRASES_VOYAGE.find((l) => l.id === id), info, '', suite);
  else if (id[0] === 'L') lecture(LECTURES.find((l) => l.id === id), info, '', suite);
  else if (id[0] === 'M') mot(MOTS.find((m) => m.id === id), info, suite);
  else if (id[0] === 'V') verbe(c, info, suite);
  else tracer(c, info, suite);
  vue.scrollTop = 0;
}
function bilan() {
  const s = seance; seance = null; prevue = null; ex = null;
  const nom = (id) => id[0] === 'X' ? ja(id.slice(2)) : id[0] === 'V' ? mixte(FORMES[id.slice(2)].nom) : ja(id.slice(2).split('/')[0]);
  vue.innerHTML = `<div class="tete"><h1>Séance finie</h1><p><b class="gros">${s.ok} sur ${s.fait}</b>réponses justes</p></div><div class="corps">${s.rate.length ? `<h2>À surveiller</h2><div class="dec">${s.rate.map((i) => `<div style="display:block;font-size:20px;font-weight:700">${nom(i)}</div>`).join('')}</div>` : '<p>Aucune erreur aujourd’hui.</p>'}<a class="bt n" href="#accueil" data-a="aller">Retour à l’accueil</a></div>`;
}

/* ---------- Écrans ---------- */
const filt = { cat: 'tout', sens: 'mix', dico: 'freq', kana: 'h', mode: 'dico', q: '', pad: false, max: 40 };
const puces = (cle, opts) => `<div class="puces">${opts.map(([v, l]) => `<button data-a="filtre" data-c="${cle}" data-v="${v}" aria-pressed="${String(filt[cle]) === String(v)}">${l}</button>`).join('')}</div>`;
let dernier = null, tour = 0;
const V = {
  accueil() {
    prevue = prevue || composer();
    const lire = prevue.filter((x) => x.m === 'l' && !/^K/.test(x.id)).length, oreille = prevue.filter((x) => x.m === 'e').length, trace = prevue.filter((x) => x.id[0] === 'K').length;
    const court = LECTURES.filter((l) => l.cat === 'menu' && l.jp.length >= 2 && l.jp.length <= 5), j = jour(), mur = [0, 1, 2].map((i) => court[(j * 3 + i) % court.length]);
    vue.innerHTML = `<div class="tete"><div class="ligne"><h1>Ta séance du jour</h1><a href="#progres">Progrès</a></div><div class="mur" lang="ja">${mur.map((l) => `<span>${esc(l.jp)}</span>`).join('')}</div></div>
    <div class="corps">${Object.keys(M.lecons).length ? '' : '<a class="carte" href="#parcours"><small>Tu débutes ?</small><b>Par où commencer</b></a>'}${suivante() ? `<a class="carte" href="#lecon-${suivante().id}"><small>${Object.keys(M.lecons).length ? 'Prochaine leçon' : 'Commence par cette leçon'}</small><b>${mixte(suivante().titre)}</b></a>` : ''}<div class="seance"><div><span>À lire</span><b>${lire}</b></div><div><span>À écouter</span><b>${oreille}</b></div><div><span>Kanji à tracer</span><b>${trace}</b></div></div>
    ${prevue.length ? `<button class="bt r" data-a="seance"><span>Commencer</span></button>` : '<p>Tout est fait pour aujourd’hui. Tu peux continuer librement avec Lire, Apprendre et Voyage.</p>'}
    ${formesOuvertes().length ? '' : '<p class="pt">Les conjugaisons arrivent dans la séance dès que tu as fait leur leçon.</p>'}
    ${kanjiPerso().length ? '' : '<p class="pt">Pour avoir des kanji à tracer, ajoute-les depuis leur fiche dans le dictionnaire.</p>'}</div>`;
  },
  lire() {
    const L = LECTURES.filter((l) => filt.cat === 'tout' || l.cat === filt.cat);
    const poids = (l) => (du(l.id) ? 0 : !M.srs[l.id] ? 1 : 2) + Math.random() * 0.9;
    const l = L.filter((x) => x.id !== dernier).map((x) => [poids(x), x]).sort((a, b) => a[0] - b[0])[0][1]; dernier = l.id;
const fin = (ok) => { noter(l.id, ok); tour++; V.lire(); vue.scrollTop = 0; }, F = puces('sens', [['mix', 'Mélangé'], ['lire', 'Lire'], ['ecoute', 'Écouter']]) + puces('cat', [['tout', 'Tout'], ...Object.entries(CATS)]);
    if (peutEcouter() && (filt.sens === 'ecoute' || (filt.sens === 'mix' && tour % 2))) ecouteEx(itEcoute(l.id), '', fin, F); else lecture(l, CATS[l.cat], F, fin);
  },
  apprendre() {
    ex = null; const n = LECONS.filter((l) => faite(l.id)).length, s = suivante(), F = formesOuvertes(), cats = [...new Set(LECONS.map((l) => l.cat))];
    const c = etapeEnCours();
    vue.innerHTML = `<div class="tete">${tete('Apprendre', `${n} sur ${LECONS.length}`)}${s ? `<div><p class="pt">${n ? 'Prochaine leçon' : 'Première leçon'}</p><p class="sens">${mixte(s.titre)}</p></div><a class="bt r" href="#lecon-${s.id}">${n ? 'Continuer' : 'Commencer'}</a>` : '<p>Tu as fait toutes les leçons.</p>'}</div>
    <div class="corps large"><a class="carte" href="#parcours"><small>Par où commencer, dans quel ordre</small><b>${c ? `Étape ${PARCOURS.indexOf(c) + 1} : ${mixte(c.titre)}` : 'Toutes les étapes sont faites'}</b></a>
    <section><h2>Toutes les leçons</h2><p class="pt">Touche un thème pour l’ouvrir.</p><div class="themes">${cats.map((x) => { const L = LECONS.filter((l) => l.cat === x), k = L.filter((l) => faite(l.id)).length; return `<details ${s && s.cat === x ? 'open' : ''}><summary><span>${x}<small>${k === L.length ? 'Tout est fait' : `${k} sur ${L.length}`}</small></span></summary><div class="lecons">${L.map(ligneLecon).join('')}</div></details>`; }).join('')}</div></section>
    <section><h2>S’entraîner</h2>${F.length > 1 ? `<p>Un mélange des formes de verbes que tu as déjà vues.</p><button class="bt" data-a="serie" data-v="${F.join()}" data-n="10">10 phrases de verbes</button>` : ''}<p>Mode avancé : tu vois un mot, tu écris sa lecture, sans choix proposés. À garder pour plus tard.</p><button class="bt" data-a="ecrire">8 mots à écrire</button></section>
    <section><h2>Affichage</h2><div>${btRom()}</div></section></div>`;
  },
  parcours() {
    ex = null; const n = PARCOURS.filter(etapeFaite).length, c = etapeEnCours();
    vue.innerHTML = `<div class="tete"><a href="#apprendre">Toutes les leçons</a>${tete('Par où commencer', `${n} sur ${PARCOURS.length}`)}<p>L’ordre conseillé quand on part de zéro. Tu peux sauter ce que tu sais déjà.</p></div><div class="corps">
    <div class="etapes">${PARCOURS.map((e, i) => { const f = etapeFaite(e), k = e.lecons.filter(faite).length; return `<details ${e === c ? 'open' : ''} class="${f ? 'faite' : e === c ? 'ici' : ''}"><summary><i>${i + 1}</i><span>${mixte(e.titre)}<small>${f ? 'Fait' : e === c ? 'Tu en es là' : ''}${!f && k ? `${e === c ? ', ' : ''}${k} sur ${e.lecons.length} leçons` : ''}</small></span></summary><div>
      <p>${mixte(e.pourquoi)}</p><p class="aide"><b>Tu peux passer à la suite quand</b> ${mixte(e.quand)}</p>
      ${e.kana ? `<button class="bt n" data-a="kana" data-v="${e.kana}">Ouvrir le tableau</button><button class="bt" data-a="etape" data-v="${e.id}">${f ? 'Je veux les revoir' : 'Je les connais'}</button>` : ''}
      ${e.lecons.length ? `<div class="lecons">${e.lecons.map((id) => ligneLecon(LECON[id])).join('')}</div>` : ''}
      ${e.lien ? `<a class="bt" href="#${e.lien[0]}">${e.lien[1]}</a>` : ''}</div></details>`; }).join('')}</div>
    <h2>Pendant tout ce temps</h2><ul>${REPERES.tous.map((x) => `<li>${mixte(x)}</li>`).join('')}</ul>
    <h2>Ce qui peut attendre</h2><ul>${REPERES.attendre.map((x) => `<li>${mixte(x)}</li>`).join('')}</ul>
    <h2>D’où vient cet ordre</h2><p>Claude l’a établi en comparant trois méthodes. Elles se rejoignent sur l’essentiel, pas sur tout.</p>${REPERES.sources.map(([n, u, d]) => `<p><a href="${u}" target="_blank" rel="noopener">${esc(n)}</a><br>${mixte(d)}</p>`).join('')}<p class="pt">Ici, le négatif et le passé familiers passent avant て, alors que Genki fait l’inverse : la leçon sur て s’appuie dessus.</p></div>`;
  },
  voyage() {
    ex = null; const n = LIEUX.filter((l) => l.id in M.tampons).length;
    vue.innerHTML = `<div class="tete">${tete('Voyage', `${n} sur ${LIEUX.length}`)}<p>Joue chaque scène sans faute pour remplir ton carnet de tampons.</p></div><div class="corps"><div class="lieux">${LIEUX.map((l) => `<a href="#lieu-${l.id}"><span class="tampon ${l.id in M.tampons ? 'plein' : ''}" lang="ja">${l.tampon}</span><span>${esc(l.titre)}</span></a>`).join('')}</div><p class="pt">En voyage, ouvre un lieu et touche « Montrer » pour afficher la phrase en grand. Ça marche sans connexion.</p></div>`;
  },
  lieu(id) {
    ex = null; const l = LIEU[id];
    vue.innerHTML = `<div class="tete"><a href="#voyage">Tous les lieux</a><div class="ligne"><h1>${esc(l.titre)}</h1><span class="tampon ${id in M.tampons ? 'plein' : ''}" lang="ja">${l.tampon}</span></div><p>${esc(l.desc)}</p></div><div class="corps"><button class="bt r" data-a="scene" data-v="${id}">Jouer la scène</button><div style="justify-self:start">${btRom()}</div><p>Touche un mot sous une phrase pour la transformer. Une seule structure te donne plusieurs phrases.</p>${l.phrases.map((p, n) => `<div class="exemple" id="p${n}">${cartePhrase(l, n, 0)}</div>`).join('')}</div>`;
  },
  lecon(id) {
    ex = null; const l = LECON[id];
    vue.innerHTML = `<div class="tete"><a href="#apprendre">Toutes les leçons</a><h1>${mixte(l.titre)}</h1><div style="justify-self:start">${btRom()}</div></div><div class="corps">${coursHTML(l)}<button class="bt r" data-a="quiz" data-v="${id}">Vérifier avec des questions</button>${faite(id) && l.formes.length ? `<h2>Entraîne-toi</h2>${l.formes.map(btForme).join('')}` : ''}</div>`;
  },
  kanji() {
    ex = null;
    const onglets = puces('mode', [['dico', 'Dictionnaire'], ['kana', 'Kana'], ['duels', 'Duels']]);
    if (filt.mode === 'duels') {
      vue.innerHTML = `<div class="tete noir"><h1>Duels</h1>${onglets}<p>Des caractères faciles à confondre, et les éléments qui trahissent le sens d’un kanji.</p><button class="bt r" data-a="duels">Jouer 8 duels</button></div><div class="corps"><h2>Ne pas confondre</h2>${DUELS.map((d) => `<details class="exemple"><summary lang="ja" style="font-size:26px;text-decoration:none">${d.c.join('　')}</summary>${lignesDuel(d)}<p>${mixte(d.ex)}</p></details>`).join('')}<h2>Les éléments utiles</h2><p>Repère-les dans un kanji inconnu : ils donnent souvent le thème.</p><div class="dec">${ELEMENTS.map((e) => `<div><strong lang="ja">${e.f[0]}</strong><span>${esc(e.sens)}<small>${ja(e.ex.join('、'))}</small></span></div>`).join('')}</div></div>`;
      return;
    }
    if (filt.mode === 'kana') {
      const c = filt.kana === 'h' ? (s) => s : kata;
      const g = (P, t) => `<div class="gk ${t || ''}">${P.map(([k, r]) => k === '_' ? '<span></span>' : `<button data-a="fiche" data-v="${c(k)}"><b lang="ja">${c(k)}</b>${r}</button>`).join('')}</div>`;
      vue.innerHTML = `<div class="tete noir"><h1>Kana</h1>${onglets}${puces('kana', [['h', 'Hiragana'], ['k', 'Katakana']])}</div><div class="corps">${filt.kana === 'h'
        ? `<div><h2>À quoi servent les hiragana ?</h2><p>C’est l’écriture de base. Ils notent les mots japonais, les fins de verbes (${ja('食べます')}) et les particules (${ja('は、を、に')}). C’est par eux qu’on commence.</p></div>`
        : `<div><h2>À quoi servent les katakana ?</h2><p>Ils notent les mêmes sons que les hiragana, avec d’autres formes. On s’en sert surtout pour les mots venus de l’étranger (${ja('コーヒー')}, café), les noms étrangers, dont le tien, les bruits, et pour attirer l’œil sur une affiche.</p></div>`}
      <p>Chaque case est un son. Une ligne garde la même consonne, une colonne la même voyelle : a, i, u, e, o. Quatre sons surprennent : ${ja(c('し'))} shi, ${ja(c('ち'))} chi, ${ja(c('つ'))} tsu, ${ja(c('ふ'))} fu. ${ja(c('ん'))} est la seule consonne qui s’écrit seule.</p><p class="pt">Touche une case pour l’entendre et voir son tracé.</p>${g(PB)}<h2>Avec ゛ et ゜</h2><p>Deux petits traits changent la consonne : ${ja(c('か'))} ka devient ${ja(c('が'))} ga. Le petit rond ne va que sur la ligne h : ${ja(c('は'))} ha devient ${ja(c('ぱ'))} pa.</p>${g(PD)}<h2>Sons combinés</h2><p>Un petit ${ja(c('ゃ'))}, ${ja(c('ゅ'))} ou ${ja(c('ょ'))} se colle au son précédent : ${ja(c('き'))} + ${ja(c('ゃ'))} = ${ja(c('きゃ'))}, kya, en une seule syllabe.</p>${g(PC, 't')}
      <div><h2>Trois signes à part</h2><p>${ja(c('っ'))} double la consonne suivante : ${ja(c('きって'))}, kitte.</p><p>${ja('ー')} allonge la voyelle, surtout en katakana : ${ja('ビール')}, biiru.</p><p>Les particules ${ja('は')}, ${ja('へ')} et ${ja('を')} se disent wa, e et o.</p></div></div>`;
      return;
    }
    vue.innerHTML = `<div class="tete noir">${tete('Kanji', KJ.length.toLocaleString('fr-FR'))}${onglets}
    <div class="outil"><input id="q" type="search" placeholder="Français, kana, kanji" aria-label="Chercher un kanji" autocomplete="off"><button class="bt j p" data-a="pad" aria-pressed="${filt.pad}">${filt.pad ? 'Fermer' : 'Tracer'}</button></div>
    ${filt.pad ? `<div class="pave"><canvas aria-label="Trace un kanji ici"></canvas><div><p class="pt">Trace le kanji que tu as vu. Le nombre de traits compte.</p><button class="bt p" data-a="annuler">Annuler un trait</button><button class="bt p" data-a="vider">Effacer</button></div></div><div class="cand" id="cand" lang="ja" aria-live="polite"></div>` : ''}
    ${puces('dico', [['freq', 'Courants'], ['lect', 'Dans les textes'], ['perso', 'Mes révisions']])}</div><div class="corps" style="padding-top:4px"><div class="liste" id="liste"></div></div>`;
    const q = $('#q'); q.value = filt.q; q.oninput = () => { filt.q = q.value; filt.max = 40; liste(); };
    if (filt.pad) ex = { pave: pave($('canvas'), (S) => { $('#cand').innerHTML = S.length ? reconnaitre(S, 12).map((k) => `<button data-a="fiche" data-v="${k}" aria-label="${k}, ${esc(K.get(k).fr)}">${k}</button>`).join('') : ''; }) };
    liste();
  },
  progres() {
    ex = null;
    const nb = (p) => Object.keys(M.srs).filter((i) => i[0] === p && etat(i) === 'a').length;
    const lus = LECTURES.filter((l) => (M.srs[l.id] || {}).b >= 1).length;
    vue.innerHTML = `<div class="tete"><h1>Tu lis ${lus} texte${lus > 1 ? 's' : ''} sur ${LECTURES.length}</h1><div style="display:grid;gap:7px">${Object.entries(CATS).map(([c, n]) => { const L = LECTURES.filter((l) => l.cat === c), o = L.filter((l) => (M.srs[l.id] || {}).b >= 1).length; return `<div class="barre"><span>${n}</span><i><i style="width:${o / L.length * 100}%"></i></i><span>${o}/${L.length}</span></div>`; }).join('')}</div></div>
    <div class="corps"><p><b class="gros">${LECONS.filter((l) => faite(l.id)).length} sur ${LECONS.length}</b>leçons faites</p><h2>Tes conjugaisons</h2><div class="fg">${Object.entries(FORMES).map(([f, o]) => { const e = etat('V:' + f); return `<div class="${e}"><b>${mixte(o.nom)}</b>${LIB[e]}</div>`; }).join('')}</div>
    <div class="deux"><p><b class="gros">${nb('M')}</b>mots acquis</p><p><b class="gros">${nb('K')}</b>kanji acquis</p></div><p class="pt">Acquis : tu réussis encore 3 semaines après.</p>
    <h2>Écoute</h2><p>Environ la moitié des questions se fait à l’oreille.</p><div><button class="bt p" data-a="ecouteon" aria-pressed="${M.ecoute}">Exercices d’écoute : ${M.ecoute ? 'oui' : 'non'}</button></div>
    <h2>Affichage</h2><p>Les rōmaji écrivent le japonais en lettres latines. Mieux vaut s’en passer dès que tu peux.</p><div>${btRom()}</div>
    <h2>Mise à jour</h2><p id="maj">Récupère la dernière version en ligne. Ta progression ne bouge pas.</p><button class="bt n" data-a="maj">Mettre à jour l’appli</button>
    <h2>Sauvegarde</h2><p>Ta progression est seulement sur cet appareil. Copie-la de temps en temps.</p><div class="deux"><button class="bt p" data-a="copier">Copier</button><button class="bt p" data-a="restaurer">Restaurer</button></div><textarea id="sauve" aria-label="Sauvegarde" placeholder="Colle ici une sauvegarde, puis touche Restaurer"></textarea><p id="msg" role="status"></p>
    <h2>Sources</h2><p class="pt">Kanji et lectures : KANJIDIC2, © EDRDG, licence CC BY-SA. Mots d’exemple : JMdict, © EDRDG, même licence, traduits par Claude. Tracés : KanjiVG, © Ulrich Apel, licence CC BY-SA 3.0. Chaque fiche indique d’où vient le sens : « Source », « Reformulé » ou « Traduit ». Les leçons, textes, dialogues et phrases d’exercice sont écrits par Claude, sans relecture par un natif.</p></div>`;
  }
};
function chercher(q) {
  q = q.trim(); const cl = plat(q), ks = [...q].filter((c) => K.has(c));
  if (ks.length) return [...new Set(ks)].map((k) => K.get(k));
  const kn = hira(q.toLowerCase()), k2 = /^[a-z]+$/.test(cl) ? versKana(cl) : null, R = [];
  for (const x of KJ) {
    const mots = x.p.split(', '); let s = 0;
    if (mots[0] === cl) s = 6; else if (mots.includes(cl)) s = 5;
    else if (x.p.split(/[^a-zœæ0-9]+/).includes(cl)) s = 3; else if (cl.length > 2 && x.p.split(/[^a-zœæ0-9]+/).some((w) => w.startsWith(cl))) s = 2;
    for (const y of [kn, k2]) if (y && /^[ぁ-ゖー]+$/.test(y)) for (const r of [...x.kun, ...x.on]) { const h = hira(r); if (h.replace('・', '') === y) s = Math.max(s, 5); else if (h.split('・')[0] === y) s = Math.max(s, 4); }
    if (s) R.push([s, x]);
  }
  return R.sort((a, b) => b[0] - a[0]).map((r) => r[1]);
}
// Niveau de confiance du sens affiché : 0 = source, 1 = traduit, 2 = reformulé
const CONF = [
  ['Source', 'Le sens vient du dictionnaire KANJIDIC2, relu par Claude.'],
  ['Traduit', 'Sens traduit de l’anglais par Claude, sans confirmation en français.'],
  ['Reformulé', 'Le sens d’origine était trompeur ou incomplet. Claude l’a corrigé.']
];
const confiance = (x) => `<div class="conf c${x.claude}"><p><b>${CONF[x.claude][0]}</b> ${CONF[x.claude][1]}</p><a class="bt p" href="https://jisho.org/search/${encodeURIComponent(x.k + ' #kanji')}" target="_blank" rel="noopener">Vérifier sur Jisho (en anglais)</a></div>`;
let corpus = null;
function liste() {
  corpus = corpus || new Set(LECTURES.map((l) => l.jp).join(''));
  const L = filt.q.trim() ? chercher(filt.q) : filt.dico === 'perso' ? kanjiPerso().map((k) => K.get(k)) : filt.dico === 'lect' ? KJ.filter((x) => corpus.has(x.k)) : KJ;
  $('#liste').innerHTML = L.slice(0, filt.max).map((x) => `<button data-a="fiche" data-v="${x.k}"><i lang="ja">${x.k}</i><span><b>${esc(x.fr)}</b>${x.claude === 1 ? '<em>Traduit</em>' : ''}<small lang="ja">${esc([...x.kun.slice(0, 3), ...x.on.slice(0, 2)].join('、'))}</small></span></button>`).join('')
    + (L.length > filt.max ? `<div class="corps"><p>${L.length.toLocaleString('fr-FR')} kanji</p><div class="bt p" style="border:0;padding:0"></div></div>` : L.length ? '' : `<p style="padding-top:14px">${filt.dico === 'perso' && !filt.q ? 'Aucun kanji pour l’instant. Ouvre une fiche et ajoute-le à tes révisions.' : 'Aucun résultat. Essaie un autre mot, ou trace le kanji.'}</p>`);
  if (L.length > filt.max) { const c = $('#liste .corps'), b = document.createElement('button'); b.className = 'bt p'; b.style.cssText = 'justify-content:center;border:2px solid'; b.dataset.a = 'plus'; b.textContent = 'Afficher plus'; c.lastElementChild.replaceWith(b); }
}
// Mots d'exemple rangés par lecture ; la partie lue par le kanji est entre crochets dans les données
const exemples = (c) => {
  const E = EXEM.get(c); if (!E) return '';
  const bloc = (t, titre, aide) => { const L = E.filter((e) => e[2] === t); return L.length ? `<h2>${titre}</h2><p class="pt">${aide}</p><div class="mots">${L.map((e) => { const k = e[1].replace(/[[\]]/g, ''); return `<button data-a="dire" data-v="${esc(k)}"><b lang="ja">${esc(e[0])}</b><span>${esc(e[4])}${e[5] ? ' <em>en anglais</em>' : ''}<small lang="ja">${esc(e[1]).replace('[', '<mark>').replace(']', '</mark>')}${rom(', ' + romaji(k))}</small></span></button>`; }).join('')}</div>` : ''; };
  return bloc(0, 'Exemples, lecture chinoise', 'Le plus souvent dans un mot de plusieurs kanji.') + bloc(1, 'Exemples, lecture japonaise', 'Le plus souvent quand le kanji est seul ou suivi de kana.') + '<p class="pt">Le passage surligné est la lecture de ce kanji. Touche un mot pour l’entendre.</p>';
};
const confus = (c) => { const D = DUELS.filter((d) => d.c.includes(c)); return D.length ? `<h2>À ne pas confondre</h2>${D.map((d) => lignesDuel(d) + `<p>${mixte(d.ex)}</p>`).join('')}` : ''; };
function ouvrir(c) {
  const x = K.get(c); let h;
  if (x) {
    const dedans = [...MOTS.filter((m) => m.t.includes(c)).map((m) => [m.t, m.k, m.m]), ...VERBES.filter((v) => v.v.includes(c)).map((v) => [v.v, v.k, v.fr])].slice(0, 6), a = M.perso.includes(c);
    h = `<div class="haut"><div class="trace">${svgTraits(c)}</div><div><h1>${esc(x.fr)}</h1><dl style="margin-top:10px">${x.kun.length ? `<div><dt>Lecture japonaise</dt><dd lang="ja">${esc(x.kun.slice(0, 4).join('、'))}</dd></div>` : ''}${x.on.length ? `<div><dt>Lecture chinoise</dt><dd lang="ja">${esc(x.on.join('、'))}</dd></div>` : ''}</dl></div></div></div>
    <div class="corps"><p>${x.n} traits${x.freq ? `, n° ${x.freq} en fréquence dans la presse` : ''}.</p>${confiance(x)}<div class="deux"><button class="bt p" data-a="rejouer">Revoir le tracé</button><button class="bt p" data-a="dire" data-v="${esc((x.kun[0] || x.on[0] || c).replace('・', ''))}">Écouter</button></div>
    ${x.el ? `<p class="aide"><b>Indice :</b> ${ja(x.el)} évoque ${esc(ELEM[x.el].sens)}. Ça aide souvent, pas toujours.</p>` : ''}${exemples(c)}${confus(c)}
    ${dedans.length && !EXEM.has(c) ? `<h2>Dans l’appli</h2><div class="dec">${dedans.map(([t, k, m]) => `<div><strong lang="ja">${esc(t)}</strong><span>${esc(m)}<small>${ja(k)}</small></span></div>`).join('')}</div>` : ''}
    <div id="ajout"><button class="bt ${a ? '' : 'r'}" style="width:100%" data-a="perso" data-v="${c}">${a ? 'Retirer de mes révisions' : 'Ajouter à mes révisions'}</button></div>`;
  } else {
    const r = c === 'ー' ? 'voyelle longue' : /^[っッ]$/.test(c) ? 'consonne doublée' : romaji(c), autre = estKata(c[0]) ? hira(c) : kata(c);
    const ex2 = MOTS.filter((m) => m.t.includes(c)).slice(0, 4), un = T.has(c);
    h = `<div class="haut"><div class="trace">${un ? svgTraits(c) : `<div lang="ja" style="font:${c.length > 1 ? 64 : 104}px/1.6 var(--pin);text-align:center">${c}</div>`}</div><div><h1>${r}</h1><p>${estKata(c[0]) ? 'Katakana' : 'Hiragana'}${c === 'ー' ? '' : `. Dans l’autre alphabet : ${ja(autre)}`}</p></div></div></div>
    <div class="corps"><p>Un kana note un son. Il n’a pas de sens tout seul.</p><div class="deux">${un ? '<button class="bt p" data-a="rejouer">Revoir le tracé</button>' : ''}${c === 'ー' || /^[っッ]$/.test(c) ? '' : `<button class="bt p" data-a="dire" data-v="${c}">Écouter</button>`}</div>${ex2.length ? `<h2>Dans l’appli</h2><div class="dec">${ex2.map((m) => `<div><strong lang="ja">${esc(m.t)}</strong><span>${esc(m.m)}<small>${ja(m.k)}${rom(', ' + romaji(m.k))}</small></span></div>`).join('')}</div>` : ''}`;
  }
  fiche.innerHTML = `<div class="tete">${h}<button class="bt n" data-a="fermer">Fermer</button></div>`;
  if (!fiche.open) fiche.showModal();
  fiche.scrollTop = 0; animer($('.trace svg', fiche));
}

/* ---------- Mise à jour depuis GitHub ---------- */
async function majAppli(b) {
  const m = $('#maj'); b.disabled = true; m.textContent = 'Je cherche une nouvelle version…';
  try {
    if (!self.caches || !navigator.serviceWorker || !navigator.serviceWorker.controller) throw new Error('installe');
    const c = await caches.open(CACHE), t = Date.now(), telech = async (f) => { const r = await fetch(`${f}?maj=${t}`, { cache: 'no-store' }); if (!r.ok) throw new Error(f); return r; };
    // La liste en ligne d'abord : une nouvelle version peut contenir de nouveaux fichiers
    const src = await (await telech('fichiers.js')).text(), L = JSON.parse(src.match(/FICHIERS\s*=\s*(\[[^\]]*\])/)[1].replace(/'/g, '"'));
    const R = await Promise.all(L.map(async (f) => [f, await telech(f)])); // tout est reçu avant de rien remplacer
    let change = 0; const neuf = [];
    for (const [f, r] of R) {
      const n = await r.blob(), a = await c.match(f), v = a && new Uint8Array(await a.arrayBuffer()), w = new Uint8Array(await n.arrayBuffer());
      if (!v || v.length !== w.length || v.some((o, i) => o !== w[i])) { change++; neuf.push([f, new Response(n, { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } })]); }
    }
    for (const [f, r] of neuf) await c.put(f, r);
    navigator.serviceWorker.getRegistration().then((r) => r && r.update()).catch(() => {});
    if (!change) { m.textContent = 'Tu as déjà la dernière version.'; b.disabled = false; return; }
    m.textContent = 'Mise à jour installée. Je relance l’appli.'; setTimeout(() => location.reload(), 900);
  } catch (e) {
    m.textContent = e.message === 'installe' ? 'Le bouton marche une fois l’appli installée depuis GitHub.' : 'Impossible de joindre GitHub. Vérifie ta connexion et réessaie. Rien n’a changé.'; b.disabled = false;
  }
}

/* ---------- Actions ---------- */
const actions = {
  romaji: () => { M.rom = !M.rom; garder(); majRom(); }, quiz: (b) => quiz(LECON[b.dataset.v]), indice: () => ex.indice(),
  serie: (b) => serie(b.dataset.v.split(','), +b.dataset.n || 5),
  aide: (b) => { const l = LECON[b.dataset.v]; fiche.innerHTML = `<div class="tete"><h1>${mixte(l.titre)}</h1></div><div class="corps">${coursHTML(l)}<button class="bt n" data-a="fermer">Fermer</button></div>`; if (!fiche.open) fiche.showModal(); fiche.scrollTop = 0; },
  montrer: () => ex.montrer(), choix: (b) => ex.choix(b.dataset.v), suivant: () => ex.suite(ex.ok), oui: () => ex.suite(true), non: () => ex.suite(false),
  annuler: () => ex.pave.annuler(), vider: () => ex.pave.vider(),
  dire: (b) => dire(b.dataset.v, b.dataset.lent), muet: () => ex.muet(), lirebulle: () => ex.lirebulle(), duels: serieDuels, ecrire: serieEcrire, scene: (b) => scene(b.dataset.v),
  ecouteon: () => { M.ecoute = !M.ecoute; garder(); prevue = null; const y = vue.scrollTop; V.progres(); vue.scrollTop = y; },
  sansecoute: () => { M.ecoute = false; garder(); prevue = null; const s = ex && ex.suite; if (seance) { for (const x of seance.q) x.m = 'l'; jouer(); } else if (location.hash === '#lire') V.lire(); else if (s) s(false); },
  brique: (b) => { const d = b.dataset, l = LIEU[d.l]; $('#p' + d.n).innerHTML = cartePhrase(l, +d.n, +d.i); dire(texteSon(phraseVoyage(l.phrases[d.n], +d.i).segs)); },
  montrer2: (b) => { fiche.innerHTML = `<div class="tete grandm"><p lang="ja">${esc(b.dataset.v)}</p><small>${esc(b.dataset.f)}</small><button class="bt n" data-a="fermer">Fermer</button></div>`; if (!fiche.open) fiche.showModal(); }, fiche: (b) => ouvrir(b.dataset.v), fermer: () => fiche.close(), rejouer: () => animer($('.trace svg', fiche)),
  perso: (b) => { const k = b.dataset.v, i = M.perso.indexOf(k), x = K.get(k);
    if (i < 0 && x.claude === 1 && !b.dataset.sur) { // sens non confirmé : prévenir avant de l'apprendre
      $('#ajout').innerHTML = `<div class="conf c1" role="alert"><p><b>Avant de l’apprendre</b> ${x.fr.startsWith('forme ancienne') ? `C’est une ${esc(x.fr)}. Apprends plutôt ${ja(x.fr.slice(-1))}.` : 'Ce sens n’est pas confirmé en français. Compare-le d’abord avec Jisho.'}</p><div class="deux"><button class="bt p" data-a="fiche" data-v="${k}">Annuler</button><button class="bt p" data-a="perso" data-v="${k}" data-sur="1">Ajouter quand même</button></div></div>`;
      $('#ajout').scrollIntoView({ block: 'nearest' }); return;
    } if (i < 0) M.perso.push(k); else M.perso.splice(i, 1); garder(); prevue = null; ouvrir(k); if ($('#liste') && filt.dico === 'perso') liste(); },
  seance: () => { seance = { q: prevue.slice(), fait: 0, ok: 0, rate: [] }; jouer(); },
  filtre: (b) => { filt[b.dataset.c] = b.dataset.v; filt.max = 40; dernier = null; const s = b.parentNode.scrollLeft, c = b.dataset.c; if (c === 'dico') filt.q = ''; route(); const p = $(`[data-c="${c}"]`); if (p) p.parentNode.scrollLeft = s; },
  pad: () => { filt.pad = !filt.pad; V.kanji(); }, plus: () => { filt.max += 80; liste(); },
  kana: (b) => { filt.mode = 'kana'; filt.kana = b.dataset.v; location.hash = 'kanji'; },
  etape: (b) => { const i = b.dataset.v, y = vue.scrollTop; if (M.etapes[i]) delete M.etapes[i]; else M.etapes[i] = jour(); garder(); V.parcours(); vue.scrollTop = M.etapes[i] ? 0 : y; },
  aller: () => route(), maj: majAppli,
  copier: async () => { const t = JSON.stringify(M); $('#sauve').value = t; try { await navigator.clipboard.writeText(t); $('#msg').textContent = 'Copié. Colle-la dans une note ou un mail.'; } catch (e) { $('#sauve').select(); $('#msg').textContent = 'Copie le texte ci-dessus à la main.'; } },
  restaurer: () => { try { const o = JSON.parse($('#sauve').value); if (!o || !o.srs) throw 0; M = lireMemoire(o); garder(); majRom(); prevue = null; V.progres(); $('#msg').textContent = 'Progression restaurée.'; } catch (e) { $('#msg').textContent = 'Ce texte n’est pas une sauvegarde valide. Rien n’a changé.'; } }
};
document.addEventListener('click', (e) => {
  if (e.target === fiche) return fiche.close();
  const b = e.target.closest('[data-a]'); if (b && actions[b.dataset.a]) actions[b.dataset.a](b);
});
function route() {
  const h = location.hash.slice(1), lc = h.startsWith('lecon-') && LECON[h.slice(6)], li = h.startsWith('lieu-') && LIEU[h.slice(5)], v = lc ? 'apprendre' : li ? 'voyage' : h !== 'lecon' && h !== 'lieu' && V[h] ? h : 'accueil';
  try { speechSynthesis.cancel(); } catch (e) { /* rien à arrêter */ }
  seance = null; if (v === 'accueil') prevue = null;
  if (fiche.open) fiche.close();
  for (const a of document.querySelectorAll('#nav a')) a.hash.slice(1) === (v === 'progres' ? 'accueil' : v === 'parcours' ? 'apprendre' : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (lc) V.lecon(lc.id); else if (li) V.lieu(li.id); else V[v]();
  vue.scrollTop = 0;
}
$('#nav').addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && a.hash === location.hash) route(); });
majRom();
charger().then(() => { addEventListener('hashchange', route); route(); }).catch(() => { vue.innerHTML = '<div class="tete"><h1>Le dictionnaire n’a pas pu se charger</h1><p>Vérifie ta connexion, puis rouvre l’appli.</p></div>'; });
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* aperçu sans mode hors ligne */ }
try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) { /* facultatif */ }
self.__test = { suivante, composer, itEcoute, norme, sensDuel, GEN, questions, reconnaitre, T: () => T, K: () => K, chercher, romaji, versKana, noter, M: () => M };
}
