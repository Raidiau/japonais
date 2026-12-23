// Caractères qui se ressemblent : caractères|comment les distinguer
const DUELS = `
人入八|人 (personne) : le trait gauche part du haut. 入 (entrer) : c'est le trait droit qui dépasse en haut. 八 (huit) : les deux traits ne se touchent pas.
土士|土 (terre) : le trait du bas est le plus long. 士 (guerrier) : c'est celui du haut.
末未|末 (fin) : le trait du haut est le plus long. 未 (pas encore) : c'est le deuxième.
日目白|日 (jour) : un trait à l'intérieur. 目 (œil) : deux traits. 白 (blanc) : un petit trait au-dessus.
大犬太|大 (grand) : rien de plus. 犬 (chien) : un point en haut à droite. 太 (gros) : un point en bas.
待持特|À gauche : 彳 pour 待 (attendre), la main 扌 pour 持 (tenir), le bœuf 牛 pour 特 (spécial).
千干|千 (mille) : le trait du haut est penché. 干 (sec) : il est bien horizontal.
右石|右 (droite) : le trait en biais dépasse au-dessus de la barre. 石 (pierre) : il part de la barre.
牛午|牛 (bœuf) : la verticale dépasse en haut. 午 (midi) : elle ne dépasse pas.
木本|木 (arbre) : l'arbre seul. 本 (livre, origine) : un petit trait marque la racine.
見貝|見 (voir) : la jambe droite se courbe et remonte. 貝 (coquillage) : deux petites jambes droites.
鳥島|鳥 (oiseau) : quatre points en bas. 島 (île) : une montagne 山 à la place des points.
問間聞|Sous le portail 門 : une bouche 口 pour 問 (question), le soleil 日 pour 間 (intervalle), une oreille 耳 pour 聞 (écouter).
開閉|Sous le portail 門 : 開 (ouvrir) contient deux traits horizontaux bien droits. 閉 (fermer) contient 才, avec un trait en biais.
名各|名 (nom) : la partie haute est 夕. 各 (chaque) : c'est 夂, avec un trait qui croise.
体休|Une personne 亻 avec 本 pour 体 (corps), avec un arbre 木 pour 休 (se reposer).
語話読|La parole 言, puis à droite : 吾 pour 語 (langue), 舌 pour 話 (parler), 売 pour 読 (lire).
水氷永|水 (eau) : rien au-dessus. 氷 (glace) : un point en haut à gauche. 永 (éternité) : un point tout en haut, au centre.
刀力|刀 (épée) : le trait gauche ne dépasse pas en haut. 力 (force) : il dépasse.
夫天|夫 (mari) : la verticale dépasse en haut. 天 (ciel) : elle ne dépasse pas.
矢失|矢 (flèche) : le trait ne dépasse pas en haut. 失 (perdre) : il dépasse.
買貸|買 (acheter) : 罒 en haut. 貸 (prêter) : 代 en haut.
駅験|Le cheval 馬 à gauche. À droite, 尺 pour 駅 (gare), 僉 simplifié pour 験 (épreuve).
住注|À gauche : une personne 亻 pour 住 (habiter), l'eau 氵 pour 注 (verser).
料科|À gauche : le riz 米 pour 料 (frais, ingrédient), la céréale 禾 pour 科 (section).
飲飯|La nourriture 食 à gauche. À droite, 欠 pour 飲 (boire), 反 pour 飯 (repas).
若苦|若 (jeune) : 右 sous la plante, avec un trait en biais. 苦 (souffrir, amer) : 古, avec une croix.
遠違|Le chemin 辶, avec 袁 pour 遠 (loin) et 韋 pour 違 (différent).
営宮|En haut : trois petits traits pour 営 (tenir un commerce), un seul pour 宮 (sanctuaire, palais).
シツ|シ (し) : les petits traits s'empilent sur le côté. ツ (つ) : ils sont alignés en haut.
ソン|ソ (そ) : le petit trait est presque vertical, le grand descend. ン (ん) : le petit trait est couché, le grand remonte.
クタケ|ク (く) : deux traits. タ (た) : un trait de plus à l'intérieur. ケ (け) : le trait long part du milieu.
ウワフ|ウ (う) : un petit trait au-dessus. ワ (わ) : une barre à gauche. フ (ふ) : rien.
ぬめ|ぬ (nu) finit par une boucle. め (me) n'en a pas.
ねれわ|ね (ne) finit par une boucle. れ (re) finit vers l'extérieur. わ (wa) se referme vers l'intérieur.
るろ|る (ru) finit par une boucle. ろ (ro) n'en a pas.
はほ|は (ha) : une seule barre horizontale. ほ (ho) : deux.
さきち|さ (sa) : une barre. き (ki) : deux barres. ち (chi) : tourné dans l'autre sens.
`.trim().split('\n').map((l) => { const i = l.indexOf('|'), c = [...l.slice(0, i)]; return { id: 'D:' + c.join(''), c, ex: l.slice(i + 1), kana: /[ぁ-ヶ]/.test(c[0]) }; });
// Éléments : formes dans les tracés|nom|thème évoqué|exemples
const ELEMENTS = `
氵水|l'eau|海泳酒洗湯
言|la parole|話語読訳
木|l'arbre, le bois|林橋枝机
扌手|la main|押持払投
亻|la personne|体住使作
女|la femme|妹姉娘
口|la bouche|味呼吸
日|le soleil, le jour|明晴暗昨
火灬|le feu|焼灯煮熱
艹|la plante|花茶薬草
辶|le chemin, le mouvement|道近送遠
食飠|la nourriture|飲飯館
金|le métal|銀鉄銅針
糸|le fil|線紙織細
車|le véhicule|転軽輪
門|le portail|開閉間
雨|la météo, le ciel|雪雲雷
疒|la maladie|病痛疲症
宀|le toit, la maison|家室宿
刂刀|la lame, couper|割別切刻
心忄|le cœur, les émotions|忘思情怖
貝|l'argent, la valeur|買貸費貯
魚|le poisson|鮭鯛鮮
犭⺨|l'animal|猫猿
囗|une enceinte|国園囲
足|le pied|路踊跳
冫|la glace, le froid|冷凍
山|la montagne|岩島岸
礻|le sacré|神社祈
彳|la marche, le déplacement|待行役
`.trim().split('\n').map((l) => { const [f, sens, ex] = l.split('|'); return { f: [...f], sens, ex: [...ex] }; });
if (typeof module !== 'undefined') module.exports = { DUELS, ELEMENTS };
