// Verbe | lecture | groupe (1, 2, 3) | sens | complément=lecture=sens | n si le verbe ne dépend pas d'une volonté
const VERBES = `
食べる|たべる|2|manger|パンを=パンを=du pain
飲む|のむ|1|boire|水を=みずを=de l'eau
買う|かう|1|acheter|切符を=きっぷを=un billet
読む|よむ|1|lire|本を=ほんを=un livre
書く|かく|1|écrire|名前を=なまえを=le nom
聞く|きく|1|écouter|音楽を=おんがくを=de la musique
見る|みる|2|regarder|映画を=えいがを=un film
行く|いく|1|aller|駅に=えきに=à la gare
帰る|かえる|1|rentrer|家に=いえに=à la maison
入る|はいる|1|entrer|店に=みせに=dans le magasin
出る|でる|2|sortir|外に=そとに=dehors
待つ|まつ|1|attendre|電車を=でんしゃを=le train
話す|はなす|1|parler|日本語を=にほんごを=japonais
使う|つかう|1|utiliser|カードを=カードを=une carte
作る|つくる|1|fabriquer, préparer|料理を=りょうりを=un plat
泳ぐ|およぐ|1|nager|海で=うみで=dans la mer
遊ぶ|あそぶ|1|jouer, s'amuser|公園で=こうえんで=au parc
乗る|のる|1|monter (transport)|バスに=バスに=dans le bus
降りる|おりる|2|descendre|電車を=でんしゃを=du train
開ける|あける|2|ouvrir|窓を=まどを=la fenêtre
閉める|しめる|2|fermer|ドアを=ドアを=la porte
押す|おす|1|pousser, appuyer|ボタンを=ボタンを=le bouton
引く|ひく|1|tirer|ドアを=ドアを=la porte
捨てる|すてる|2|jeter|ゴミを=ゴミを=les déchets
払う|はらう|1|payer|お金を=おかねを=de l'argent
借りる|かりる|2|emprunter, louer|傘を=かさを=un parapluie
返す|かえす|1|rendre|鍵を=かぎを=la clé
覚える|おぼえる|2|mémoriser|漢字を=かんじを=les kanji
教える|おしえる|2|enseigner, indiquer|道を=みちを=le chemin
休む|やすむ|1|se reposer|家で=いえで=à la maison
歩く|あるく|1|marcher|町を=まちを=dans la ville
走る|はしる|1|courir|公園を=こうえんを=dans le parc
持つ|もつ|1|tenir, porter|荷物を=にもつを=un bagage
取る|とる|1|prendre|写真を=しゃしんを=une photo
撮る|とる|1|photographier|写真を=しゃしんを=une photo
呼ぶ|よぶ|1|appeler|店員を=てんいんを=le serveur
頼む|たのむ|1|commander, demander|ビールを=ビールを=une bière
座る|すわる|1|s'asseoir|席に=せきに=sur un siège
起きる|おきる|2|se lever|七時に=しちじに=à 7 heures
寝る|ねる|2|dormir|早く=はやく=tôt
始める|はじめる|2|commencer|仕事を=しごとを=le travail
焼く|やく|1|griller|魚を=さかなを=du poisson
洗う|あらう|1|laver|手を=てを=les mains
する|する|3|faire|予約を=よやくを=une réservation
勉強する|べんきょうする|3|étudier|日本語を=にほんごを=le japonais
来る|くる|3|venir|日本に=にほんに=au Japon
死ぬ|しぬ|1|mourir|虫が=むしが=l'insecte|n
降る|ふる|1|tomber (pluie)|雨が=あめが=la pluie|n
始まる|はじまる|1|commencer (tout seul)|祭りが=まつりが=la fête|n
閉まる|しまる|1|se fermer|店が=みせが=le magasin|n
分かる|わかる|1|comprendre|意味が=いみが=le sens|n
ある|ある|1|exister, y avoir|時間が=じかんが=du temps|n
`.replace('取る|とる|1|prendre|写真を=しゃしんを=une photo', '取る|とる|1|prendre|塩を=しおを=le sel')
  .trim().split('\n').map((l) => {
    const [v, k, g, fr, c, n] = l.split('|'); const [t, ck, m] = c.split('=');
    return { v, k, g: +g, fr, c: { t, k: ck, m }, n: !!n };
  });
const A = (t, k, m) => ({ t, k, m });
// niveau 1 = bases, 2 = suite, 3 = avancé. vol : réservé aux verbes de volonté
const FORMES = {
  poli: { nom: 'Présent poli', niv: 1, av: [A('毎日', 'まいにち', 'tous les jours'), A('明日', 'あした', 'demain'), A('今日', 'きょう', "aujourd'hui")] },
  neg: { nom: 'Négatif', niv: 1, av: [A('今日は', 'きょうは', "aujourd'hui"), A('今は', 'いまは', 'en ce moment'), A('明日は', 'あしたは', 'demain')] },
  negp: { nom: 'Négatif poli', niv: 1, av: [A('今日は', 'きょうは', "aujourd'hui"), A('明日は', 'あしたは', 'demain')] },
  passe: { nom: 'Passé', niv: 1, av: [A('昨日', 'きのう', 'hier'), A('先週', 'せんしゅう', 'la semaine dernière'), A('さっき', 'さっき', "tout à l'heure")] },
  passep: { nom: 'Passé poli', niv: 1, av: [A('昨日', 'きのう', 'hier'), A('去年', 'きょねん', "l'an dernier")] },
  te: { nom: 'Forme en て', niv: 1, av: [] },
  passen: { nom: 'Passé négatif', niv: 2, av: [A('昨日は', 'きのうは', 'hier'), A('先週は', 'せんしゅうは', 'la semaine dernière')] },
  tai: { nom: 'Envie, たい', niv: 2, vol: 1, av: [A('今度', 'こんど', 'la prochaine fois'), A('いつか', 'いつか', 'un jour'), A('明日', 'あした', 'demain')] },
  naide: { nom: 'Interdiction douce, ないで', niv: 2, vol: 1, av: [A('今', 'いま', 'maintenant'), A('まだ', 'まだ', 'encore')] },
  pot: { nom: 'Pouvoir faire', niv: 3, vol: 1, av: [A('明日', 'あした', 'demain'), A('一人で', 'ひとりで', 'tout seul')] },
  ba: { nom: 'Condition, ば', niv: 3, av: [A('もし', 'もし', 'si')] },
  tara: { nom: 'Condition, たら', niv: 3, av: [A('もし', 'もし', 'si')] },
  vol: { nom: 'Proposition, よう', niv: 3, vol: 1, av: [A('一緒に', 'いっしょに', 'ensemble'), A('明日', 'あした', 'demain')] },
  pas: { nom: 'Passif', niv: 3, vol: 1, av: [] }
};
const L_ = { う: 'わいえお', く: 'かきけこ', ぐ: 'がぎげご', す: 'さしせそ', つ: 'たちてと', ぬ: 'なにねの', ぶ: 'ばびべぼ', む: 'まみめも', る: 'らりれろ' };
const TE = { う: 'って', つ: 'って', る: 'って', む: 'んで', ぶ: 'んで', ぬ: 'んで', く: 'いて', ぐ: 'いで', す: 'して' };
// w : le verbe (kanji ou kana). g : groupe. kana : true si w est écrit en kana (utile pour 来る)
function conj(w, g, f, kana) {
  const r = w.slice(0, -1), e = w.slice(-1);
  const ta = (te) => te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た');
  if (g === 3 && w.endsWith('する')) {
    const p = w.slice(0, -2);
    return p + { poli: 'します', neg: 'しない', negp: 'しません', passe: 'した', passep: 'しました', te: 'して', passen: 'しなかった', tai: 'したい', naide: 'しないで', pot: 'できる', ba: 'すれば', tara: 'したら', vol: 'しよう', pas: 'される' }[f];
  }
  if (g === 3) {
    const i = kana ? 'き' : '来', o = kana ? 'こ' : '来', u = kana ? 'く' : '来';
    return { poli: i + 'ます', neg: o + 'ない', negp: i + 'ません', passe: i + 'た', passep: i + 'ました', te: i + 'て', passen: o + 'なかった', tai: i + 'たい', naide: o + 'ないで', pot: o + 'られる', ba: u + 'れば', tara: i + 'たら', vol: o + 'よう', pas: o + 'られる' }[f];
  }
  if (g === 2) return r + { poli: 'ます', neg: 'ない', negp: 'ません', passe: 'た', passep: 'ました', te: 'て', passen: 'なかった', tai: 'たい', naide: 'ないで', pot: 'られる', ba: 'れば', tara: 'たら', vol: 'よう', pas: 'られる' }[f];
  const [a, i, é, o] = L_[e];
  if (w === 'ある' && (f === 'neg' || f === 'passen')) return f === 'neg' ? 'ない' : 'なかった';
  const te = r + (/^(行く|いく)$/.test(w) ? 'って' : TE[e]);
  return { poli: r + i + 'ます', neg: r + a + 'ない', negp: r + i + 'ません', passe: ta(te), passep: r + i + 'ました', te, passen: r + a + 'なかった', tai: r + i + 'たい', naide: r + a + 'ないで', pot: r + é + 'る', ba: r + é + 'ば', tara: ta(te) + 'ら', vol: r + o + 'う', pas: r + a + 'れる' }[f];
}
const FIN = { poli: 'ます', neg: 'ない', negp: 'ません', passep: 'ました', passen: 'なかった', tai: 'たい', naide: 'ないで', pot: 'る', ba: 'ば', vol: 'う', pas: 'れる' };
function regle(x, f) {
  if (x.g === 3) return `${x.v} est irrégulier : cette forme s'apprend par cœur.`;
  if (x.v === 'ある' && (f === 'neg' || f === 'passen')) return 'Exception : le négatif de ある est simplement ない.';
  if (x.g === 2) return `Groupe 2 : retire る, ajoute ${conj('る', 2, f)}.`;
  const e = x.v.slice(-1), piege = /[いきしちにひみりえけせてねへめれ]る$/.test(x.k) ? ` Piège : ${x.v} finit comme un verbe du groupe 2, mais il est du groupe 1.` : '';
  if (x.v === '行く' && /^(te|passe|tara)$/.test(f)) return `Exception : 行く donne 行って, pas 行いて.${f === 'te' ? '' : ' Le て devient ensuite ' + (f === 'passe' ? 'た.' : 'たら.')}`;
  if (f === 'te') return `Groupe 1 : la fin ${e} devient ${TE[e]}.${piege}`;
  if (f === 'passe' || f === 'tara') return `Groupe 1 : comme la forme en て, avec ${TE[e].endsWith('で') ? 'だ' : 'た'}${f === 'tara' ? 'ら' : ''} à la fin.${piege}`;
  const [a, i, é, o] = L_[e], s = /^(poli|negp|passep|tai)$/.test(f) ? i : /^(neg|passen|naide|pas)$/.test(f) ? a : f === 'vol' ? o : é;
  return `Groupe 1 : ${e} devient ${s}, puis ajoute ${FIN[f]}.${piege}`;
}
// Avec ces verbes, を marque un lieu traversé ou quitté (ou reste plus naturel) : il ne devient pas が au potentiel
const LIEU = new Set(['歩く', '走る', '降りる', '待つ', '呼ぶ']);
const hasard = (t) => t[Math.floor(Math.random() * t.length)];
const melange = (t) => { t = t.slice(); for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
function question(f, x) {
  const F = FORMES[f];
  x = x || hasard(VERBES.filter((v) => !(F.vol && v.n)));
  const ok = conj(x.v, x.g, f), kana = conj(x.k, x.g, f, true);
  const faux = new Set();
  if (x.g < 3 && f !== 'pot') faux.add(conj(x.v.slice(0, -1) + (x.g === 2 ? 'る' : x.v.slice(-1)), x.g === 2 ? 1 : 2, f));
  if (x.g === 1 && /^(te|passe|tara)$/.test(f)) {
    const r = x.v.slice(0, -1);
    for (const t of ['って', 'んで', 'いて', 'して']) faux.add(r + (f === 'te' ? t : t.slice(0, -1) + (t.endsWith('で') ? 'だ' : 'た') + (f === 'tara' ? 'ら' : '')));
  }
  const prox = { poli: ['negp', 'passep', 'neg'], neg: ['passen', 'negp', 'te'], negp: ['poli', 'neg', 'passep'], passe: ['te', 'passen', 'passep'], passep: ['poli', 'passe', 'negp'], te: ['passe', 'naide', 'poli'], passen: ['neg', 'passe', 'negp'], tai: ['poli', 'te', 'vol'], naide: ['neg', 'te', 'negp'], pot: ['pas', 'vol', 'ba', 'tai'], ba: ['tara', 'pot', 'neg'], tara: ['ba', 'passe', 'te'], vol: ['tai', 'pot', 'ba'], pas: ['pot', 'passe', 'neg', 'te'] }[f];
  const autres = melange([...faux].filter((t) => t !== ok)).slice(0, 2);
  for (const p of prox) { const t = conj(x.v, x.g, p); if (autres.length < 3 && t !== ok && !autres.includes(t)) autres.push(t); }
  const avant = [];
  if (F.av.length) avant.push(hasard(F.av));
  if (f !== 'pas') avant.push(f === 'pot' && x.c.t.endsWith('を') && !LIEU.has(x.v) ? { t: x.c.t.slice(0, -1) + 'が', k: x.c.k.slice(0, -1) + 'が', m: x.c.m } : x.c);
  const apres = (f === 'te' && !x.n) || f === 'naide' ? [A('ください', 'ください', "s'il vous plaît")] : [];
  // て seul, ば et たら ne terminent pas une phrase
  const fin = /^(ba|tara)$/.test(f) || (f === 'te' && x.n) ? '、…' : '。';
  return { f, x, ok, kana, fin, opts: melange([ok, ...autres]), avant, apres, regle: regle(x, f) };
}
if (typeof module !== 'undefined') module.exports = { VERBES, FORMES, conj, question, regle };
