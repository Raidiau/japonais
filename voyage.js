// Voyage. # id|titre|tampon|description
// P phrase|traduction|choix pour ~ (texte=lecture=sens=morceau de traduction, qui remplace {} dans la phrase française)
// D situation|réplique entendue|traduction|bonne réponse|fausse|fausse     (réponse = id.numéro de phrase, puis /choix)
const VOYAGE_TXT = `
# base|Les mots magiques|礼|Les phrases qui te sauvent partout.
P すみません=すみません=excusez-moi|Excusez-moi.
P ありがとうございます=ありがとうございます=merci beaucoup|Merci beaucoup.
P お願いします=おねがいします=s'il vous plaît|S'il vous plaît.
P 大丈夫=だいじょうぶ=ça va, sans problème;です=です=être|Ça va, non merci.
P 日本語=にほんご=japonais;が=が=objet de « comprendre »;少し=すこし=un peu;分かります=わかります=comprendre (poli)|Je comprends un peu le japonais.
P もう=もう=encore;一度=いちど=une fois;お願いします=おねがいします=s'il vous plaît|Encore une fois, s'il vous plaît.
P ゆっくり=ゆっくり=lentement;話して=はなして=parler (forme en て);ください=ください=s'il vous plaît|Parlez lentement, s'il vous plaît.
P ~;が=が=objet de « comprendre »;分かります=わかります=comprendre (poli);か=か=question|Comprenez-vous {} ?|英語=えいご=anglais=l'anglais;フランス語=フランスご=français=le français
P フランス=フランス=France;から=から=depuis;来ました=きました=être venu (poli)|Je viens de France.
D Une dame ramasse ton parapluie et te le rend. Remercie-la.|はい=はい=voilà;、==;どうぞ=どうぞ=tenez|Voilà, tenez.|base.1|base.6|base.3
D On te demande d'où tu viens. Réponds.|どこ=どこ=où;から=から=depuis;来ました=きました=être venu (poli);か=か=question|D'où venez-vous ?|base.8|base.1|resto.6
D On te parle trop vite. Demande de parler lentement.|何か=なにか=quelque chose;お探し=おさがし=en train de chercher (poli);です=です=être;か=か=question|Vous cherchez quelque chose ?|base.6|base.1|resto.6
D À la caisse. Refuse le sac poliment.|袋=ふくろ=sac;は=は=thème (se dit wa);いります=いります=avoir besoin (poli);か=か=question|Avez-vous besoin d'un sac ?|base.3|base.2|base.7
# chemin|Demander son chemin|道|Trouver un lieu, et comprendre la réponse.
P ~;は=は=thème (se dit wa);どこ=どこ=où;です=です=être;か=か=question|Où est {} ?|駅=えき=gare=la gare;バス停=バスてい=arrêt de bus=l'arrêt de bus;コンビニ=コンビニ=supérette=la supérette;交番=こうばん=poste de police=le poste de police
P ~;に=に=vers;行きたい=いきたい=vouloir aller;です=です=(politesse)|Je voudrais aller {}.|京都駅=きょうとえき=gare de Kyoto=à la gare de Kyoto;空港=くうこう=aéroport=à l'aéroport;この住所=このじゅうしょ=cette adresse=à cette adresse
P ここ=ここ=ici;から=から=depuis;遠い=とおい=loin;です=です=être;か=か=question|C'est loin d'ici ?
P 歩いて=あるいて=à pied;行けます=いけます=pouvoir aller (poli);か=か=question|Peut-on y aller à pied ?
P 地図=ちず=plan;を=を=objet (se dit o);見せて=みせて=montrer (forme en て);ください=ください=s'il vous plaît|Montrez-moi le plan, s'il vous plaît.
P まっすぐ=まっすぐ=tout droit;行って=いって=aller (forme en て);ください=ください=s'il vous plaît|Allez tout droit.
P ~;に=に=vers;曲がって=まがって=tourner (forme en て);ください=ください=s'il vous plaît|Tournez {}.|右=みぎ=droite=à droite;左=ひだり=gauche=à gauche
P 道=みち=chemin;に=に=dans;迷いました=まよいました=s'être perdu (poli)|Je me suis perdu.
D Un passant s'arrête. Demande où est la gare.|はい=はい=oui;、==;何=なん=quoi;です=です=être;か=か=question|Oui, qu'y a-t-il ?|chemin.0|chemin.2|resto.4
D Demande si c'est loin.|まっすぐ=まっすぐ=tout droit;行って=いって=aller (forme en て);、==;右=みぎ=droite;に=に=vers;曲がって=まがって=tourner (forme en て);ください=ください=s'il vous plaît|Allez tout droit, puis tournez à droite.|chemin.2|chemin.7|resto.7
D Remercie-le.|歩いて=あるいて=à pied;五分=ごふん=cinq minutes;です=です=être|C'est à cinq minutes à pied.|base.1|chemin.7|base.5
# toilettes|Trouver les toilettes|洗|La question la plus urgente du voyage.
P トイレ=トイレ=toilettes;は=は=thème (se dit wa);どこ=どこ=où;です=です=être;か=か=question|Où sont les toilettes ?
P トイレ=トイレ=toilettes;を=を=objet (se dit o);借りて=かりて=emprunter (forme en て);も=も=même;いい=いい=bien;です=です=être;か=か=question|Puis-je utiliser vos toilettes ?
P この=この=ce;近く=ちかく=proximité;に=に=à (lieu);トイレ=トイレ=toilettes;は=は=thème (se dit wa);あります=あります=il y a (chose);か=か=question|Y a-t-il des toilettes près d'ici ?
P ~;の=の=de (lien);トイレ=トイレ=toilettes;は=は=thème (se dit wa);どこ=どこ=où;です=です=être;か=か=question|Où sont les toilettes {} ?|男性用=だんせいよう=pour hommes=pour hommes;女性用=じょせいよう=pour femmes=pour femmes
P トイレットペーパー=トイレットペーパー=papier toilette;が=が=sujet;ありません=ありません=il n'y a pas|Il n'y a pas de papier toilette.
D Dans une supérette. Demande à utiliser les toilettes.|いらっしゃいませ=いらっしゃいませ=bienvenue|Bienvenue.|toilettes.1|magasin.0|toilettes.4
D Remercie le vendeur.|はい=はい=oui;、==;奥=おく=fond;に=に=à (lieu);あります=あります=il y a (chose)|Oui, elles sont au fond.|base.1|base.6|toilettes.4
D Dans la rue. Demande s'il y a des toilettes près d'ici.|どう=どう=comment;しました=しました=avoir fait (poli);か=か=question|Que se passe-t-il ?|toilettes.2|gare.4|resto.0
# gare|À la gare|駅|Acheter un billet et monter dans le bon train.
P 切符売り場=きっぷうりば=guichet;は=は=thème (se dit wa);どこ=どこ=où;です=です=être;か=か=question|Où achète-t-on les billets ?
P ~;まで=まで=jusqu'à;いくら=いくら=combien;です=です=être;か=か=question|Combien coûte le trajet jusqu'à {} ?|東京=とうきょう=Tokyo=Tokyo;京都=きょうと=Kyoto=Kyoto;大阪=おおさか=Osaka=Osaka
P この=この=ce;電車=でんしゃ=train;は=は=thème (se dit wa);~;に=に=vers;行きます=いきます=aller (poli);か=か=question|Ce train va-t-il à {} ?|東京=とうきょう=Tokyo=Tokyo;京都=きょうと=Kyoto=Kyoto;大阪=おおさか=Osaka=Osaka
P 次=つぎ=prochain;の=の=de (lien);電車=でんしゃ=train;は=は=thème (se dit wa);何時=なんじ=quelle heure;です=です=être;か=か=question|À quelle heure est le prochain train ?
P 何番線=なんばんせん=quelle voie;です=です=être;か=か=question|C'est quelle voie ?
P 京都=きょうと=Kyoto;まで=まで=jusqu'à;~;お願いします=おねがいします=s'il vous plaît|{} pour Kyoto, s'il vous plaît.|二枚=にまい=deux (billets)=Deux billets;一枚=いちまい=un (billet)=Un billet;三枚=さんまい=trois (billets)=Trois billets
P どこ=どこ=où;で=で=à (lieu);乗り換えます=のりかえます=changer de train (poli);か=か=question|Où faut-il changer de train ?
D Au guichet. Demande deux billets pour Kyoto.|次=つぎ=suivant;の=の=de (lien);方=かた=personne (poli);、==;どうぞ=どうぞ=je vous en prie|Personne suivante, je vous en prie.|gare.5|gare.3|base.3
D Demande sur quelle voie part ton train.|京都=きょうと=Kyoto;まで=まで=jusqu'à;二枚=にまい=deux (billets);です=です=être;ね=ね=n'est-ce pas|Deux billets pour Kyoto, c'est bien ça.|gare.4|resto.7|gare.0
D Sur le quai. Demande si ce train va à Kyoto.|電車=でんしゃ=train;が=が=sujet;まいります=まいります=arrive (très poli)|Un train arrive.|gare.2/1|gare.0|chemin.4
# resto|Au restaurant|食|De l'entrée jusqu'à l'addition.
P ~;です=です=être|{}.|一人=ひとり=une personne=Je suis seul;二人=ふたり=deux personnes=Nous sommes deux;四人=よにん=quatre personnes=Nous sommes quatre
P メニュー=メニュー=carte;を=を=objet (se dit o);ください=ください=donnez-moi, s'il vous plaît|La carte, s'il vous plaît.
P これ=これ=ceci;を=を=objet (se dit o);ください=ください=donnez-moi, s'il vous plaît|Je prends ceci, s'il vous plaît.
P ~;を=を=objet (se dit o);ください=ください=donnez-moi, s'il vous plaît|{}, s'il vous plaît.|お水=おみず=eau=De l'eau;お茶=おちゃ=thé=Un thé;ビール=ビール=bière=Une bière
P おすすめ=おすすめ=recommandation;は=は=thème (se dit wa);何=なん=quoi;です=です=être;か=か=question|Que me recommandez-vous ?
P ~;が=が=objet du verbe pouvoir;食べられません=たべられません=ne pas pouvoir manger (poli)|Je ne peux pas manger {}.|肉=にく=viande=de viande;魚=さかな=poisson=de poisson;卵=たまご=œuf=d'œufs
P お会計=おかいけい=addition;、==;お願いします=おねがいします=s'il vous plaît|L'addition, s'il vous plaît.
P とても=とても=très;おいしかった=おいしかった=c'était bon;です=です=(politesse)|C'était très bon.
P カード=カード=carte;で=で=avec;払えます=はらえます=pouvoir payer (poli);か=か=question|Puis-je payer par carte ?
D À l'entrée. Dis que vous êtes deux.|いらっしゃいませ=いらっしゃいませ=bienvenue;。==;何名様=なんめいさま=combien de personnes (très poli);です=です=être;か=か=question|Bienvenue. Combien de personnes ?|resto.0/1|resto.0/2|resto.7
D Tu hésites. Demande ce qu'on te recommande.|ご注文=ごちゅうもん=commande;は=は=thème (se dit wa);お決まり=おきまり=décidé;です=です=être;か=か=question|Vous avez choisi ?|resto.4|resto.6|resto.0
D Le repas était délicieux. Dis-le.|お味=おあじ=goût;は=は=thème (se dit wa);いかが=いかが=comment (poli);でした=でした=était;か=か=question|C'était bon ?|resto.7|resto.4|gare.4
# magasin|Au magasin|買|Regarder, essayer, payer.
P これ=これ=ceci;は=は=thème (se dit wa);いくら=いくら=combien;です=です=être;か=か=question|Combien coûte ceci ?
P 袋=ふくろ=sac;は=は=thème (se dit wa);いりません=いりません=ne pas avoir besoin (poli)|Je n'ai pas besoin de sac.
P 見て=みて=regarder (forme en て);いる=いる=être en train de;だけ=だけ=seulement;です=です=être|Je regarde seulement.
P 試着して=しちゃくして=essayer un vêtement (forme en て);も=も=même;いい=いい=bien;です=です=être;か=か=question|Puis-je l'essayer ?
P もっと=もっと=plus;~;の=の=celui;は=は=thème (se dit wa);あります=あります=il y a (chose);か=か=question|En avez-vous un {} ?|大きい=おおきい=grand=plus grand;小さい=ちいさい=petit=plus petit;安い=やすい=pas cher=moins cher
P 免税=めんぜい=détaxe;できます=できます=pouvoir faire (poli);か=か=question|Pouvez-vous faire la détaxe ?
D Dis que tu regardes seulement.|何か=なにか=quelque chose;お探し=おさがし=en train de chercher (poli);です=です=être;か=か=question|Vous cherchez quelque chose ?|magasin.2|magasin.5|base.4
D Le pull est trop petit. Demande s'il y a plus grand.|サイズ=サイズ=taille;は=は=thème (se dit wa);いかが=いかが=comment (poli);です=です=être;か=か=question|La taille vous convient ?|magasin.4/0|magasin.4/1|magasin.1
D Tu as déjà un sac à dos. Dis que tu n'as pas besoin de sac.|袋=ふくろ=sac;は=は=thème (se dit wa);ご利用=ごりよう=utilisation (poli);です=です=être;か=か=question|Souhaitez-vous un sac ?|magasin.1|magasin.3|magasin.0
# hotel|À l'hôtel|宿|Arriver, dormir, repartir.
P チェックイン=チェックイン=enregistrement;を=を=objet (se dit o);お願いします=おねがいします=s'il vous plaît|Je voudrais m'enregistrer, s'il vous plaît.
P 予約して=よやくして=réserver (forme en て);います=います=état|J'ai une réservation.
P チェックアウト=チェックアウト=départ;は=は=thème (se dit wa);何時=なんじ=quelle heure;です=です=être;か=か=question|À quelle heure faut-il libérer la chambre ?
P 荷物=にもつ=bagages;を=を=objet (se dit o);預かって=あずかって=garder (forme en て);もらえます=もらえます=pouvoir recevoir (poli);か=か=question|Pouvez-vous garder mes bagages ?
P 朝食=ちょうしょく=petit-déjeuner;は=は=thème (se dit wa);何時=なんじ=quelle heure;から=から=à partir de;です=です=être;か=か=question|À partir de quelle heure est le petit-déjeuner ?
P 部屋=へや=chambre;の=の=de (lien);鍵=かぎ=clé;を=を=objet (se dit o);なくしました=なくしました=avoir perdu (poli)|J'ai perdu la clé de ma chambre.
P ~;が=が=sujet;つきません=つきません=ne s'allume pas (poli)|{} ne s'allume pas.|エアコン=エアコン=climatisation=La climatisation;電気=でんき=lumière=La lumière;テレビ=テレビ=télévision=La télévision
D À la réception. Dis que tu as réservé.|ご予約=ごよやく=réservation;は=は=thème (se dit wa);ございます=ございます=il y a (très poli);か=か=question|Avez-vous une réservation ?|hotel.1|hotel.6|hotel.5
D On te donne ta chambre. Demande l'heure du petit-déjeuner.|お部屋=おへや=chambre;は=は=thème (se dit wa);五階=ごかい=5e niveau (notre 4e étage);です=です=être|Votre chambre est au quatrième étage.|hotel.4|hotel.3|hotel.0
D Tu pars. Demande si on peut garder ta valise.|チェックアウト=チェックアウト=départ;です=です=être;ね=ね=n'est-ce pas|Vous libérez la chambre, c'est bien ça ?|hotel.3|hotel.4|hotel.0
# aide|Demander de l'aide|助|En espérant ne jamais en avoir besoin. Au Japon : police 110, ambulance et pompiers 119.
P 助けて=たすけて=aider, secourir (forme en て);ください=ください=s'il vous plaît|Aidez-moi, s'il vous plaît.
P ~;を=を=objet (se dit o);呼んで=よんで=appeler (forme en て);ください=ください=s'il vous plaît|Appelez {}, s'il vous plaît.|警察=けいさつ=police=la police;救急車=きゅうきゅうしゃ=ambulance=une ambulance;医者=いしゃ=médecin=un médecin
P ~;を=を=objet (se dit o);なくしました=なくしました=avoir perdu (poli)|J'ai perdu {}.|財布=さいふ=portefeuille=mon portefeuille;パスポート=パスポート=passeport=mon passeport;携帯電話=けいたいでんわ=téléphone portable=mon téléphone
P ~;が=が=sujet;痛い=いたい=faire mal;です=です=(politesse)|J'ai mal {}.|頭=あたま=tête=à la tête;お腹=おなか=ventre=au ventre;喉=のど=gorge=à la gorge;歯=は=dent=aux dents
P ~;は=は=thème (se dit wa);どこ=どこ=où;です=です=être;か=か=question|Où est {} ?|病院=びょういん=hôpital=l'hôpital;薬局=やっきょく=pharmacie=la pharmacie
P 英語=えいご=anglais;が=が=objet du verbe pouvoir;話せる=はなせる=pouvoir parler;人=ひと=personne;は=は=thème (se dit wa);います=います=il y a (être vivant);か=か=question|Y a-t-il quelqu'un qui parle anglais ?
P 電車=でんしゃ=train;の=の=de (lien);中=なか=intérieur;で=で=dans (lieu);なくしました=なくしました=avoir perdu (poli)|Je l'ai perdu dans le train.
D Au poste de police. Dis que tu as perdu ton portefeuille.|どう=どう=comment;しました=しました=avoir fait (poli);か=か=question|Que se passe-t-il ?|aide.2|aide.3|gare.1
D Dis que tu l'as perdu dans le train.|どこ=どこ=où;で=で=à (lieu);なくしました=なくしました=avoir perdu (poli);か=か=question|Où l'avez-vous perdu ?|aide.6|gare.3|aide.4
D Réponds que tu comprends un peu.|日本語=にほんご=japonais;は=は=thème (se dit wa);分かります=わかります=comprendre (poli);か=か=question|Comprenez-vous le japonais ?|base.4|aide.1|chemin.7
`;
const LIEUX = [];
{
  const seg = (x) => { const [t, k, m, f] = x.split('='); return { t, k, m, f }; }, segs = (s) => s.split(';').map((x) => (x === '~' ? x : seg(x)));
  for (const l of VOYAGE_TXT.trim().split('\n')) {
    const c = l[0], r = l.slice(2).split('|'), d = LIEUX[LIEUX.length - 1];
    if (c === '#') LIEUX.push({ id: r[0], titre: r[1], tampon: r[2], desc: r[3], phrases: [], pas: [] });
    else if (c === 'P') d.phrases.push({ gab: segs(r[0]), fr: r[1], choix: r[2] ? r[2].split(';').map(seg) : null });
    else d.pas.push({ but: r[0], segs: segs(r[1]), fr: r[2], rep: r.slice(3) });
  }
}
// Phrase complète, avec le choix numéro i dans la case à remplir
function phraseVoyage(p, i = 0) {
  const c = p.choix && p.choix[i], S = p.gab.map((s) => (s === '~' ? { ...c, trou: 1 } : s));
  return { segs: S, jp: S.map((s) => s.t).join(''), fr: c ? p.fr.replace('{}', c.f) : p.fr };
}
const phraseRef = (r) => { const [a, i = 0] = r.split('/'), [l, n] = a.split('.'); return phraseVoyage(LIEUX.find((x) => x.id === l).phrases[n], +i); };
const PHRASES_VOYAGE = LIEUX.flatMap((l) => l.phrases.flatMap((p) => (p.choix || [0]).map((_, i) => { const f = phraseVoyage(p, i); return { id: 'P:' + f.jp, ...f, lieu: l.id, cat: 'voyage' }; })));
if (typeof module !== 'undefined') module.exports = { LIEUX, PHRASES_VOYAGE, phraseVoyage, phraseRef };
