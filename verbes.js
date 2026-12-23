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
// niveau 1 = bases, 2 = suite, 3 = avancé. d : consigne affichée avec la question
const FORMES = {
  poli: { nom: 'Présent poli', niv: 1, d: 'Dis que tu fais ou feras l’action, poliment.' },
  negp: { nom: 'Négatif poli', niv: 1, d: 'Dis que l’action ne se fait pas, poliment.' },
  neg: { nom: 'Négatif familier', niv: 1, d: 'Dis que l’action ne se fait pas, comme à un ami.' },
  passep: { nom: 'Passé poli', niv: 1, d: 'Dis que l’action a été faite, poliment.' },
  passe: { nom: 'Passé familier', niv: 1, d: 'Dis que l’action a été faite, comme à un ami.' },
  passen: { nom: 'Passé négatif', niv: 2, d: 'Dis que l’action n’a pas été faite, comme à un ami.' },
  te: { nom: 'Forme en て', niv: 1, d: 'Demande de faire l’action : « … s’il vous plaît ».' },
  naide: { nom: 'Ne pas faire, ないで', niv: 2, d: 'Demande de ne pas faire l’action.' },
  tai: { nom: 'Envie, たい', niv: 2, d: 'Dis que tu as envie de faire l’action.' },
  pot: { nom: 'Pouvoir faire', niv: 3, d: 'Dis qu’on peut faire l’action.' },
  ba: { nom: 'Si, avec ば', niv: 3, d: 'Pose une condition : « si… ».' },
  tara: { nom: 'Si, avec たら', niv: 3, d: 'Pose une condition : « si » ou « quand ».' },
  vol: { nom: 'Proposer, よう', niv: 3, d: 'Propose de faire l’action ensemble.' },
  pas: { nom: 'Passif', niv: 3, d: 'Dis que l’action est subie ou faite par quelqu’un d’autre.' }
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

// Phrases d'exercice : forme|verbe|phrase avec ~ à la place du verbe|traduction
const PHRASES = `
poli|食べる|毎朝=まいあさ=chaque matin;、==;パン=パン=pain;を=を=objet;~|Chaque matin, je mange du pain.
poli|飲む|毎日=まいにち=tous les jours;、==;水=みず=eau;を=を=objet;~|Je bois de l'eau tous les jours.
poli|行く|明日=あした=demain;、==;東京=とうきょう=Tokyo;に=に=vers;~|Demain, je vais à Tokyo.
poli|起きる|七時=しちじ=7 heures;に=に=à (moment);~|Je me lève à 7 heures.
poli|寝る|今日=きょう=aujourd'hui;は=は=thème (se dit wa);早く=はやく=tôt;~|Aujourd'hui, je me couche tôt.
poli|待つ|駅=えき=gare;で=で=à (lieu);友達=ともだち=ami;を=を=objet;~|J'attends un ami à la gare.
poli|読む|毎日=まいにち=tous les jours;、==;本=ほん=livre;を=を=objet;~|Je lis tous les jours.
poli|買う|コンビニ=コンビニ=supérette;で=で=dans (lieu);水=みず=eau;を=を=objet;~|J'achète de l'eau à la supérette.
poli|乗る|ここ=ここ=ici;で=で=à (lieu);電車=でんしゃ=train;に=に=dans;~|Je prends le train ici.
poli|聞く|家=いえ=maison;で=で=à (lieu);音楽=おんがく=musique;を=を=objet;~|J'écoute de la musique à la maison.
negp|話す|日本語=にほんご=japonais;は=は=thème (se dit wa);~|Je ne parle pas japonais.
negp|飲む|お酒=おさけ=alcool;は=は=thème (se dit wa);~|Je ne bois pas d'alcool.
negp|行く|今日=きょう=aujourd'hui;は=は=thème (se dit wa);~|Aujourd'hui, je n'y vais pas.
negp|食べる|肉=にく=viande;は=は=thème (se dit wa);~|Je ne mange pas de viande.
negp|使う|カード=カード=carte;は=は=thème (se dit wa);~|Je n'utilise pas de carte.
negp|分かる|意味=いみ=sens;が=が=objet de « comprendre »;~|Je ne comprends pas le sens.
negp|ある|時間=じかん=temps;が=が=sujet;~|Je n'ai pas le temps.
negp|見る|朝=あさ=matin;は=は=thème (se dit wa);テレビ=テレビ=télévision;を=を=objet;~|Le matin, je ne regarde pas la télé.
negp|買う|袋=ふくろ=sac;は=は=thème (se dit wa);~|Je n'achète pas de sac.
negp|降る|明日=あした=demain;は=は=thème (se dit wa);雨=あめ=pluie;が=が=sujet;~|Demain, il ne pleuvra pas.
neg|食べる|肉=にく=viande;は=は=thème (se dit wa);~|Je ne mange pas de viande.
neg|飲む|お酒=おさけ=alcool;は=は=thème (se dit wa);~|Je ne bois pas d'alcool.
neg|行く|明日=あした=demain;は=は=thème (se dit wa);~|Demain, je n'y vais pas.
neg|見る|テレビ=テレビ=télévision;は=は=thème (se dit wa);~|Je ne regarde pas la télé.
neg|買う|今日=きょう=aujourd'hui;は=は=thème (se dit wa);何も=なにも=rien;~|Aujourd'hui, je n'achète rien.
neg|する|今日=きょう=aujourd'hui;は=は=thème (se dit wa);仕事=しごと=travail;を=を=objet;~|Aujourd'hui, je ne travaille pas.
neg|来る|彼=かれ=lui;は=は=thème (se dit wa);~|Il ne vient pas.
neg|帰る|まだ=まだ=pas encore;~|Je ne rentre pas encore.
neg|使う|カード=カード=carte;は=は=thème (se dit wa);~|Je n'utilise pas de carte.
neg|分かる|意味=いみ=sens;が=が=objet de « comprendre »;~|Je ne comprends pas le sens.
passep|行く|昨日=きのう=hier;、==;京都=きょうと=Kyoto;に=に=vers;~|Hier, je suis allé à Kyoto.
passep|起きる|七時=しちじ=7 heures;に=に=à (moment);~|Je me suis levé à 7 heures.
passep|払う|お金=おかね=argent;は=は=thème (se dit wa);もう=もう=déjà;~|J'ai déjà payé.
passep|返す|鍵=かぎ=clé;を=を=objet;~|J'ai rendu la clé.
passep|撮る|寺=てら=temple;で=で=dans (lieu);写真=しゃしん=photo;を=を=objet;~|J'ai pris des photos au temple.
passep|閉まる|店=みせ=magasin;が=が=sujet;~|Le magasin a fermé.
passep|始まる|祭り=まつり=fête;が=が=sujet;~|La fête a commencé.
passep|降りる|次=つぎ=suivant;の=の=de (lien);駅=えき=gare;で=で=à (lieu);~|Je suis descendu à la gare suivante.
passep|覚える|新しい=あたらしい=nouveau;漢字=かんじ=kanji;を=を=objet;~|J'ai mémorisé de nouveaux kanji.
passep|頼む|ビール=ビール=bière;を=を=objet;~|J'ai commandé une bière.
passe|食べる|昨日=きのう=hier;、==;寿司=すし=sushi;を=を=objet;~|Hier, j'ai mangé des sushis.
passe|見る|先週=せんしゅう=la semaine dernière;、==;映画=えいが=film;を=を=objet;~|La semaine dernière, j'ai vu un film.
passe|買う|新しい=あたらしい=nouveau;傘=かさ=parapluie;を=を=objet;~|J'ai acheté un nouveau parapluie.
passe|乗る|電車=でんしゃ=train;に=に=dans;~|J'ai pris le train.
passe|遊ぶ|公園=こうえん=parc;で=で=à (lieu);~|J'ai joué au parc.
passe|泳ぐ|海=うみ=mer;で=で=dans (lieu);~|J'ai nagé dans la mer.
passe|歩く|駅=えき=gare;まで=まで=jusqu'à;~|J'ai marché jusqu'à la gare.
passe|書く|名前=なまえ=nom;を=を=objet;~|J'ai écrit mon nom.
passe|話す|友達=ともだち=ami;と=と=avec;~|J'ai parlé avec un ami.
passe|降る|昨日=きのう=hier;、==;雨=あめ=pluie;が=が=sujet;~|Hier, il a plu.
passe|行く|京都=きょうと=Kyoto;に=に=vers;~|Je suis allé à Kyoto.
passen|食べる|昨日=きのう=hier;、==;何も=なにも=rien;~|Hier, je n'ai rien mangé.
passen|降る|昨日=きのう=hier;は=は=thème (se dit wa);雨=あめ=pluie;が=が=sujet;~|Hier, il n'a pas plu.
passen|入る|その=その=ce;店=みせ=magasin;に=に=dans;~|Je ne suis pas entré dans ce magasin.
passen|飲む|お酒=おさけ=alcool;は=は=thème (se dit wa);~|Je n'ai pas bu d'alcool.
passen|分かる|意味=いみ=sens;が=が=objet de « comprendre »;~|Je n'ai pas compris le sens.
passen|ある|時間=じかん=temps;が=が=sujet;~|Je n'ai pas eu le temps.
passen|撮る|写真=しゃしん=photo;は=は=thème (se dit wa);~|Je n'ai pas pris de photos.
passen|来る|彼=かれ=lui;は=は=thème (se dit wa);~|Il n'est pas venu.
passen|寝る|昨日=きのう=hier;は=は=thème (se dit wa);~|Hier, je n'ai pas dormi.
passen|買う|何も=なにも=rien;~|Je n'ai rien acheté.
te|書く|ここ=ここ=ici;に=に=à (lieu);名前=なまえ=nom;を=を=objet;~;ください=ください=s'il vous plaît|Écrivez votre nom ici, s'il vous plaît.
te|待つ|少し=すこし=un peu;~;ください=ください=s'il vous plaît|Attendez un peu, s'il vous plaît.
te|押す|この=この=ce;ボタン=ボタン=bouton;を=を=objet;~;ください=ください=s'il vous plaît|Appuyez sur ce bouton, s'il vous plaît.
te|開ける|窓=まど=fenêtre;を=を=objet;~;ください=ください=s'il vous plaît|Ouvrez la fenêtre, s'il vous plaît.
te|閉める|ドア=ドア=porte;を=を=objet;~;ください=ください=s'il vous plaît|Fermez la porte, s'il vous plaît.
te|教える|道=みち=chemin;を=を=objet;~;ください=ください=s'il vous plaît|Indiquez-moi le chemin, s'il vous plaît.
te|座る|ここ=ここ=ici;に=に=à (lieu);~;ください=ください=s'il vous plaît|Asseyez-vous ici, s'il vous plaît.
te|来る|早く=はやく=vite;~;ください=ください=s'il vous plaît|Venez vite, s'il vous plaît.
te|話す|日本語=にほんご=japonais;で=で=en (moyen);~;ください=ください=s'il vous plaît|Parlez en japonais, s'il vous plaît.
te|行く|駅=えき=gare;まで=まで=jusqu'à;~;ください=ください=s'il vous plaît|Allez jusqu'à la gare, s'il vous plaît.
te|読む|この=この=ce;本=ほん=livre;を=を=objet;~;ください=ください=s'il vous plaît|Lisez ce livre, s'il vous plaît.
naide|入る|ここ=ここ=ici;に=に=dans;~;ください=ください=s'il vous plaît|N'entrez pas ici, s'il vous plaît.
naide|捨てる|ゴミ=ゴミ=déchets;を=を=objet;~;ください=ください=s'il vous plaît|Ne jetez pas de déchets, s'il vous plaît.
naide|撮る|写真=しゃしん=photo;を=を=objet;~;ください=ください=s'il vous plaît|Ne prenez pas de photos, s'il vous plaît.
naide|座る|ここ=ここ=ici;に=に=à (lieu);~;ください=ください=s'il vous plaît|Ne vous asseyez pas ici, s'il vous plaît.
naide|押す|この=この=ce;ボタン=ボタン=bouton;を=を=objet;~;ください=ください=s'il vous plaît|N'appuyez pas sur ce bouton, s'il vous plaît.
naide|開ける|窓=まど=fenêtre;を=を=objet;~;ください=ください=s'il vous plaît|N'ouvrez pas la fenêtre, s'il vous plaît.
naide|泳ぐ|ここ=ここ=ici;で=で=à (lieu);~;ください=ください=s'il vous plaît|Ne nagez pas ici, s'il vous plaît.
naide|飲む|この=この=ce;水=みず=eau;を=を=objet;~;ください=ください=s'il vous plaît|Ne buvez pas cette eau, s'il vous plaît.
naide|走る|ここ=ここ=ici;で=で=à (lieu);~;ください=ください=s'il vous plaît|Ne courez pas ici, s'il vous plaît.
naide|使う|電話=でんわ=téléphone;を=を=objet;~;ください=ください=s'il vous plaît|N'utilisez pas le téléphone, s'il vous plaît.
tai|食べる|寿司=すし=sushi;が=が=objet du désir;~|Je veux manger des sushis.
tai|飲む|水=みず=eau;が=が=objet du désir;~|Je veux boire de l'eau.
tai|行く|日本=にほん=Japon;に=に=vers;~|Je veux aller au Japon.
tai|帰る|家=いえ=maison;に=に=vers;~|Je veux rentrer à la maison.
tai|話す|日本語=にほんご=japonais;を=を=objet;~|Je veux parler japonais.
tai|買う|新しい=あたらしい=nouveau;靴=くつ=chaussures;を=を=objet;~|Je veux acheter de nouvelles chaussures.
tai|寝る|早く=はやく=tôt;~|Je veux me coucher tôt.
tai|休む|少し=すこし=un peu;~|Je veux me reposer un peu.
tai|泳ぐ|海=うみ=mer;で=で=dans (lieu);~|Je veux nager dans la mer.
tai|見る|この=この=ce;映画=えいが=film;を=を=objet;~|Je veux voir ce film.
pot|話す|日本語=にほんご=japonais;が=が=objet du verbe pouvoir;~|Je peux parler japonais.
pot|読む|漢字=かんじ=kanji;が=が=objet du verbe pouvoir;~|Je peux lire les kanji.
pot|買う|ここ=ここ=ici;で=で=à (lieu);切符=きっぷ=billet;が=が=objet du verbe pouvoir;~|On peut acheter des billets ici.
pot|使う|この=この=ce;店=みせ=magasin;は=は=thème (se dit wa);カード=カード=carte;が=が=objet du verbe pouvoir;~|Dans ce magasin, on peut payer par carte.
pot|泳ぐ|この=この=ce;海=うみ=mer;で=で=dans (lieu);~|On peut nager dans cette mer.
pot|来る|明日=あした=demain;、==;~|Je peux venir demain.
pot|食べる|生=なま=cru;の=の=de (lien);魚=さかな=poisson;が=が=objet du verbe pouvoir;~|Je peux manger du poisson cru.
pot|する|電話=でんわ=téléphone;で=で=par (moyen);予約=よやく=réservation;が=が=objet du verbe pouvoir;~|On peut réserver par téléphone.
pot|行く|一人=ひとり=une personne;で=で=en étant;~|Je peux y aller seul.
pot|書く|漢字=かんじ=kanji;で=で=en (moyen);名前=なまえ=nom;が=が=objet du verbe pouvoir;~|Je peux écrire mon nom en kanji.
ba|行く|早く=はやく=tôt;~;、==;間に合う=まにあう=être à l'heure|Si on part tôt, on sera à l'heure.
ba|押す|ボタン=ボタン=bouton;を=を=objet;~;、==;ドア=ドア=porte;が=が=sujet;開く=あく=s'ouvrir|Si on appuie sur le bouton, la porte s'ouvre.
ba|聞く|駅=えき=gare;で=で=à (lieu);~;、==;分かる=わかる=comprendre, savoir|Si on demande à la gare, on saura.
ba|読む|毎日=まいにち=tous les jours;~;、==;覚える=おぼえる=mémoriser|Si on lit tous les jours, on retient.
ba|降る|雨=あめ=pluie;が=が=sujet;~;、==;行かない=いかない=ne pas aller|S'il pleut, je n'y vais pas.
ba|ある|時間=じかん=temps;が=が=sujet;~;、==;行きたい=いきたい=vouloir aller|Si j'ai le temps, je veux y aller.
ba|見る|地図=ちず=carte, plan;を=を=objet;~;、==;分かる=わかる=comprendre|Si on regarde le plan, on comprend.
ba|使う|カード=カード=carte;を=を=objet;~;、==;安い=やすい=pas cher;です=です=(politesse)|Si on utilise la carte, c'est moins cher.
ba|来る|友達=ともだち=ami;が=が=sujet;~;、==;楽しい=たのしい=amusant;です=です=(politesse)|Si mes amis viennent, ce sera amusant.
ba|歩く|駅=えき=gare;まで=まで=jusqu'à;~;、==;十五分=じゅうごふん=quinze minutes;です=です=c'est|À pied jusqu'à la gare, il y en a pour quinze minutes.
tara|降る|雨=あめ=pluie;が=が=sujet;~;、==;帰ります=かえります=rentrer (poli)|S'il pleut, je rentre.
tara|行く|日本=にほん=Japon;に=に=vers;~;、==;寿司=すし=sushi;を=を=objet;食べたい=たべたい=vouloir manger|Quand j'irai au Japon, je veux manger des sushis.
tara|帰る|家=いえ=maison;に=に=vers;~;、==;寝ます=ねます=dormir (poli)|Quand je serai rentré, je dormirai.
tara|ある|時間=じかん=temps;が=が=sujet;~;、==;来て=きて=venir (forme en て);ください=ください=s'il vous plaît|Si vous avez le temps, venez.
tara|来る|東京=とうきょう=Tokyo;に=に=vers;~;、==;電話して=でんわして=téléphoner (forme en て);ください=ください=s'il vous plaît|Quand vous viendrez à Tokyo, appelez-moi.
tara|分かる|答え=こたえ=réponse;が=が=objet de « comprendre »;~;、==;教えて=おしえて=indiquer (forme en て);ください=ください=s'il vous plaît|Si vous trouvez la réponse, dites-la-moi.
tara|閉まる|店=みせ=magasin;が=が=sujet;~;、==;帰ります=かえります=rentrer (poli)|Quand le magasin sera fermé, je rentrerai.
tara|出る|駅=えき=gare;を=を=lieu quitté;~;、==;右=みぎ=droite;です=です=c'est|Quand vous sortez de la gare, c'est à droite.
tara|読む|この=この=ce;本=ほん=livre;を=を=objet;~;、==;返して=かえして=rendre (forme en て);ください=ください=s'il vous plaît|Quand vous aurez lu ce livre, rendez-le-moi.
tara|起きる|朝=あさ=matin;~;、==;水=みず=eau;を=を=objet;飲みます=のみます=boire (poli)|Quand je me lève le matin, je bois de l'eau.
vol|食べる|一緒に=いっしょに=ensemble;~|Mangeons ensemble.
vol|帰る|早く=はやく=tôt;~|Rentrons tôt.
vol|休む|ここ=ここ=ici;で=で=à (lieu);少し=すこし=un peu;~|Reposons-nous un peu ici.
vol|見る|一緒に=いっしょに=ensemble;映画=えいが=film;を=を=objet;~|Regardons un film ensemble.
vol|乗る|次=つぎ=suivant;の=の=de (lien);電車=でんしゃ=train;に=に=dans;~|Prenons le prochain train.
vol|行く|明日=あした=demain;、==;海=うみ=mer;に=に=vers;~|Demain, allons à la mer.
vol|歩く|駅=えき=gare;まで=まで=jusqu'à;~|Marchons jusqu'à la gare.
vol|待つ|ここ=ここ=ici;で=で=à (lieu);~|Attendons ici.
vol|呼ぶ|タクシー=タクシー=taxi;を=を=objet;~|Appelons un taxi.
vol|飲む|ビール=ビール=bière;を=を=objet;~|Buvons une bière.
pas|読む|この=この=ce;本=ほん=livre;は=は=thème (se dit wa);よく=よく=souvent;~|Ce livre est beaucoup lu.
pas|食べる|この=この=ce;魚=さかな=poisson;は=は=thème (se dit wa);よく=よく=souvent;~|Ce poisson est souvent mangé.
pas|使う|この=この=ce;言葉=ことば=mot;は=は=thème (se dit wa);よく=よく=souvent;~|Ce mot est souvent utilisé.
pas|作る|豆腐=とうふ=tofu;は=は=thème (se dit wa);大豆=だいず=soja;から=から=à partir de;~|Le tofu est fait à partir de soja.
pas|呼ぶ|先生=せんせい=professeur;に=に=par;名前=なまえ=nom;を=を=objet;~|Le professeur m'appelle par mon nom.
pas|頼む|友達=ともだち=ami;に=に=par;仕事=しごと=travail;を=を=objet;~|Un ami me demande de faire un travail.
pas|聞く|名前=なまえ=nom;を=を=objet;~|On me demande mon nom.
pas|見る|母=はは=ma mère;に=に=par;~|Je suis vu par ma mère.
pas|捨てる|ここ=ここ=ici;に=に=à (lieu);ゴミ=ゴミ=déchets;が=が=sujet;~|Des déchets sont jetés ici.
pas|閉める|夜=よる=soir;は=は=thème (se dit wa);ドア=ドア=porte;が=が=sujet;~|Le soir, la porte est fermée.
`.trim().split('\n').map((l) => {
  const [f, v, s, fr] = l.split('|'), segs = s.split(';').map((x) => { if (x === '~') return x; const [t, k, m] = x.split('='); return { t, k, m }; }), i = segs.indexOf('~');
  return { f, x: VERBES.find((y) => y.v === v), avant: segs.slice(0, i), apres: segs.slice(i + 1), fr };
});
const hasard = (t) => t[Math.floor(Math.random() * t.length)];
const melange = (t) => { t = t.slice(); for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
function question(f, sauf = [], p) {
  const P = PHRASES.filter((y) => y.f === f), libres = P.filter((y) => !sauf.includes(y));
  p = p || hasard(libres.length ? libres : P);
  const x = p.x;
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
  return { f, x, p, ok, kana, opts: melange([ok, ...autres]), avant: p.avant, apres: p.apres, fr: p.fr, regle: regle(x, f) };
}
if (typeof module !== 'undefined') module.exports = { VERBES, FORMES, PHRASES, conj, question, regle };
