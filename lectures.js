// Une lecture par ligne : catégorie | traduction | morceaux séparés par ; sous la forme texte=lecture=sens
// Pour en ajouter une, copie une ligne et change-la. Un signe de ponctuation s'écrit 。==
const LECTURES_TXT = `
menu|Brochettes de poulet|焼き=やき=grillé;鳥=とり=volaille
menu|Menu poisson grillé|焼き=やき=grillé;魚=ざかな=poisson;定食=ていしょく=menu complet
menu|Bol de riz au bœuf|牛=ぎゅう=bœuf;丼=どん=bol de riz garni
menu|Bière pression|生=なま=cru, pression;ビール=ビール=bière
menu|Déjeuner du jour|日替わり=ひがわり=qui change chaque jour;ランチ=ランチ=déjeuner
menu|Grande portion offerte|大盛り=おおもり=grande portion;無料=むりょう=gratuit
menu|Boissons à volonté|飲み=のみ=boire;放題=ほうだい=à volonté
menu|La suggestion du jour|本日=ほんじつ=aujourd'hui;の=の=de (lien);おすすめ=おすすめ=recommandation
menu|800 yens taxe comprise|税込み=ぜいこみ=taxe comprise;八百=はっぴゃく=huit cents;円=えん=yen
menu|Eau en libre-service|お水=おみず=eau;は=は=thème (se dit wa);セルフサービス=セルフサービス=libre-service;です=です=c'est
menu|Thé froid|冷たい=つめたい=froid;お茶=おちゃ=thé
menu|Ramen au miso|味噌=みそ=miso;ラーメン=ラーメン=ramen
menu|Porc pané et riz au curry|豚=とん=porc;カツ=カツ=viande panée;カレー=カレー=curry
affiche|Entrée interdite|立入=たちいり=entrée, accès;禁止=きんし=interdiction
affiche|Photos interdites|撮影=さつえい=prise de vue;禁止=きんし=interdiction
affiche|Interdiction de fumer|禁煙=きんえん=interdiction de fumer
affiche|Sortie de secours|非常=ひじょう=urgence;口=ぐち=ouverture, sortie
affiche|Attention à la marche|足元=あしもと=à tes pieds;注意=ちゅうい=attention
affiche|Attention à la tête|頭上=ずじょう=au-dessus de la tête;注意=ちゅうい=attention
affiche|Chaussures strictement interdites|土足=どそく=chaussures aux pieds;厳禁=げんきん=strictement interdit
affiche|En panne|故障=こしょう=panne;中=ちゅう=en cours
affiche|Travaux en cours|工事=こうじ=travaux;中=ちゅう=en cours
affiche|Accès réservé au personnel|関係者=かんけいしゃ=personne concernée;以外=いがい=sauf;立入=たちいり=accès;禁止=きんし=interdiction
affiche|Ne jetez pas de déchets|ゴミ=ゴミ=déchets;を=を=objet du verbe (se dit o);捨てないで=すてないで=sans jeter;ください=ください=s'il vous plaît
affiche|Toilettes|お手洗い=おてあらい=toilettes
affiche|Tirer|引く=ひく=tirer
affiche|Pousser|押す=おす=pousser
affiche|Parking|駐車=ちゅうしゃ=stationnement;場=じょう=lieu
affiche|Attention, chien méchant|猛犬=もうけん=chien féroce;注意=ちゅうい=attention
affiche|Ne lâchez pas votre chien dans ce parc|この=この=ce;公園=こうえん=parc;では=では=dans (lieu + thème);犬=いぬ=chien;を=を=objet du verbe (se dit o);放さないで=はなさないで=sans lâcher;ください=ください=s'il vous plaît;。==
magasin|Ouvert|営業=えいぎょう=activité commerciale;中=ちゅう=en cours
magasin|En préparation, pas encore ouvert|準備=じゅんび=préparation;中=ちゅう=en cours
magasin|Jour de fermeture hebdomadaire|定休=ていきゅう=repos fixe;日=び=jour
magasin|Moitié prix|半=はん=moitié;額=がく=montant
magasin|20 % de remise|二割=にわり=20 %;引=びき=réduction
magasin|Liquidation avant fermeture|閉店=へいてん=fermeture du magasin;セール=セール=soldes
magasin|Nouveau produit|新=しん=nouveau;商品=しょうひん=article, produit
magasin|La caisse est par ici|お会計=おかいけい=paiement, addition;は=は=thème (se dit wa);こちら=こちら=par ici
magasin|Cabine d'essayage|試着=しちゃく=essayage;室=しつ=pièce
magasin|Épuisé|売り切れ=うりきれ=tout vendu
magasin|Un seul article par personne|お一人様=おひとりさま=un client;一点=いってん=un article;限り=かぎり=limite
magasin|Les sacs sont payants|袋=ふくろ=sac;は=は=thème (se dit wa);有料=ゆうりょう=payant;です=です=c'est
magasin|Détaxe|免税=めんぜい=exemption de taxe
magasin|Retours non acceptés|返品=へんぴん=retour d'article;できません=できません=pas possible (poli)
magasin|Espèces uniquement|現金=げんきん=argent liquide;のみ=のみ=seulement
magasin|Vêtements pour hommes, 1er étage|紳士服=しんしふく=vêtements pour hommes;二階=にかい=2e niveau (notre 1er étage)
transport|Sortie|出口=でぐち=sortie
transport|Entrée|入口=いりぐち=entrée
transport|Sortie est|東=ひがし=est;口=ぐち=ouverture, sortie
transport|Vente de billets|切符=きっぷ=billet;売り場=うりば=lieu de vente
transport|Train omnibus|各駅=かくえき=chaque gare;停車=ていしゃ=arrêt
transport|Prochain arrêt : terminus|次=つぎ=prochain;は=は=thème (se dit wa);終点=しゅうてん=terminus;です=です=c'est
transport|Sièges prioritaires|優先=ゆうせん=priorité;席=せき=siège
transport|Voie 2|二番=にばん=numéro deux;線=せん=ligne, voie
transport|Un train arrive|電車=でんしゃ=train;が=が=sujet;まいります=まいります=arrive (très poli)
transport|Pour descendre, appuyez sur le bouton|お降り=おおり=descente (poli);の=の=de (lien);方=かた=personne (poli);は=は=thème (se dit wa);ボタン=ボタン=bouton;を=を=objet du verbe (se dit o);押して=おして=appuyer (forme en て);ください=ください=s'il vous plaît
transport|Circulation suspendue|運転=うんてん=conduite, circulation;見合わせ=みあわせ=suspension
transport|Arrêt de bus|バス=バス=bus;停=てい=arrêt
emballage|À consommer de préférence avant|賞味=しょうみ=dégustation;期限=きげん=date limite
emballage|À conserver au frais|要=よう=nécessaire;冷蔵=れいぞう=réfrigération
emballage|Lait|牛乳=ぎゅうにゅう=lait de vache
emballage|Réchauffer au micro-ondes|電子レンジ=でんしレンジ=micro-ondes;で=で=avec;温める=あたためる=réchauffer
emballage|Soja produit au Japon|国産=こくさん=produit dans le pays;大豆=だいず=soja
emballage|Sans sucre (saccharose) ajouté|砂糖=さとう=sucre;不使用=ふしよう=non utilisé
emballage|Goût salé|塩=しお=sel;味=あじ=goût
emballage|Lessive|洗濯用=せんたくよう=pour le linge;洗剤=せんざい=détergent
emballage|Curry épicé|辛口=からくち=goût fort, piquant;カレー=カレー=curry
emballage|Ouvrir ici|こちら=こちら=ce côté;から=から=depuis;開けて=あけて=ouvrir (forme en て);ください=ください=s'il vous plaît
emballage|Shampooing|シャンプー=シャンプー=shampooing
annonce|Fête d'été, le 15 août|夏祭り=なつまつり=fête d'été;八月=はちがつ=août;十五日=じゅうごにち=le 15
annonce|Feu d'artifice annulé en cas de pluie|花火=はなび=feu d'artifice;大会=たいかい=grand événement;は=は=thème (se dit wa);雨天=うてん=temps de pluie;中止=ちゅうし=annulation;です=です=c'est;。==
annonce|Entrée gratuite|入場=にゅうじょう=entrée dans un lieu;無料=むりょう=gratuit
annonce|Nous recrutons (job à temps partiel)|アルバイト=アルバイト=petit boulot;募集=ぼしゅう=recrutement;中=ちゅう=en cours
annonce|Fermé tous les lundis|毎週=まいしゅう=chaque semaine;月曜日=げつようび=lundi;は=は=thème (se dit wa);休み=やすみ=repos, congé;です=です=c'est;。==
annonce|Une nouvelle boulangerie a ouvert devant la gare. Elle est ouverte dès 7 h du matin.|駅前=えきまえ=devant la gare;に=に=à (lieu);新しい=あたらしい=nouveau;パン屋=パンや=boulangerie;が=が=sujet;できました=できました=a été créé;。==;朝=あさ=matin;七時=しちじ=7 heures;から=から=à partir de;開いて=あいて=ouvrir (forme en て);います=います=être en train de, état;。==
annonce|En raison du typhon, nous fermons aujourd'hui à 15 h.|台風=たいふう=typhon;の=の=de (lien);ため=ため=à cause de;、==;本日=ほんじつ=aujourd'hui;は=は=thème (se dit wa);午後=ごご=après-midi;三時=さんじ=3 heures;に=に=à (moment);閉店=へいてん=fermeture du magasin;します=します=faire (poli);。==
annonce|Nous cherchons un chat perdu.|迷子=まいご=égaré;の=の=de (lien);猫=ねこ=chat;を=を=objet du verbe (se dit o);探して=さがして=chercher (forme en て);います=います=être en train de;。==
annonce|Exposition jusqu'à dimanche|展覧会=てんらんかい=exposition;は=は=thème (se dit wa);日曜日=にちようび=dimanche;まで=まで=jusqu'à;です=です=c'est;。==
`;
const CATS = { menu: 'Menus', affiche: 'Panneaux', magasin: 'Magasins', transport: 'Transports', emballage: 'Produits', annonce: 'Annonces' };
const LECTURES = LECTURES_TXT.trim().split('\n').map((l) => {
  const [cat, fr, s] = l.split('|');
  const segs = s.split(';').map((x) => { const [t, k, m] = x.split('='); return { t, k, m }; });
  const jp = segs.map((x) => x.t).join('');
  return { id: 'L:' + jp, cat, fr, segs, jp };
});
// Lectures valables seulement collées à un autre mot : 焼き魚 (ざかな), 非常口 (ぐち)… on ne les révise pas seules
const COLLES = /^(魚|口|日|引|中|丼|場|停|新|室|線|要|定休)$/;
// Mots à réviser : tirés des lectures, sans les particules ni les mots purement grammaticaux
const MOTS = [];
{
  const vus = new Set();
  for (const l of LECTURES) for (const s of l.segs) {
    if (!s.m || vus.has(s.t) || COLLES.test(s.t) || /^[ぁ-ん]+$/.test(s.t) || /forme en|sans /.test(s.m)) continue;
    vus.add(s.t); MOTS.push({ id: 'M:' + s.t, ...s, src: l });
  }
}
if (typeof module !== 'undefined') module.exports = { LECTURES, MOTS, CATS };
