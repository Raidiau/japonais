// Leçons. # id|catégorie|titre|options   T texte   E exemple (morceaux texte=lecture=sens)|traduction
// ! piège   W mots de vocabulaire   Q question|bonne réponse|fausse|fausse|explication
// options : formes de verbe travaillées (f:te,naide) ou questions fabriquées (g:nombre, prix, heure, date, groupe)
const LECONS_TXT = `
# phrase|Premiers pas|La phrase simple avec です
T En français : « je suis étudiant ». En japonais, le verbe se met à la fin. です veut dire « c'est » ou « être », en version polie.
T On ne dit pas « je » quand c'est évident. Il n'y a ni article, ni masculin, ni pluriel.
E 学生=がくせい=étudiant;です=です=être (poli);。==|Je suis étudiant.
E ラーメン=ラーメン=ramen;です=です=c'est;。==|Ce sont des ramen.
E 駅=えき=gare;です=です=c'est;。==|C'est la gare.
E 駅=えき=gare;じゃないです=じゃないです=ce n'est pas;。==|Ce n'est pas la gare.
E 休み=やすみ=jour de repos;でした=でした=c'était;。==|C'était un jour de repos.
! です ne change pas selon la personne : « je suis », « tu es » et « c'est » s'écrivent pareil. Le contexte décide.
Q Où se place です ?|À la fin de la phrase|Au début de la phrase|Juste après le sujet|Le verbe ferme toujours la phrase.
Q Que veut dire 駅です。?|C'est la gare.|Où est la gare ?|C'était la gare.|駅 = gare, です = c'est.
Q Comment dire « ce n'est pas » ?|じゃないです|でした|ですか|でした est le passé, ですか la question.
# wa|Premiers pas|La particule は : de quoi on parle
T Une particule est un petit mot collé après un autre. Elle dit à quoi il sert. は annonce le sujet de conversation : « quant à… ».
T は s'écrit « ha » mais se prononce « wa » quand c'est la particule.
E 私=わたし=moi;は=は=thème (se dit wa);学生=がくせい=étudiant;です=です=être;。==|Je suis étudiant.
E 今日=きょう=aujourd'hui;は=は=thème (se dit wa);休み=やすみ=jour de repos;です=です=c'est;。==|Aujourd'hui, c'est fermé.
E トイレ=トイレ=toilettes;は=は=thème (se dit wa);二階=にかい=2e niveau (notre 1er étage);です=です=c'est;。==|Les toilettes sont au premier étage.
E これ=これ=ceci;は=は=thème (se dit wa);水=みず=eau;です=です=c'est;。==|Ceci est de l'eau.
! は ne veut pas dire « est ». C'est です qui joue ce rôle.
Q Dans 今日は休みです, comment se dit は ?|wa|ha|ba|La particule は se dit toujours wa.
Q À quoi sert は ?|À dire de quoi on parle|À dire où ça se passe|À poser une question|は pose le thème de la phrase.
Q Que veut dire トイレは二階です。?|Les toilettes sont au premier étage.|Il y a deux toilettes.|Où sont les toilettes ?|二階 est le 2e niveau japonais, donc notre premier étage.
# wonide|Premiers pas|Les particules を, に et で
T を marque ce qui reçoit l'action : ce qu'on mange, ce qu'on lit. Il se dit « o ».
T に marque une destination ou une heure précise. で marque l'endroit où l'on fait quelque chose, ou le moyen utilisé.
E パン=パン=pain;を=を=objet (se dit o);食べます=たべます=manger (poli);。==|Je mange du pain.
E 京都=きょうと=Kyoto;に=に=vers;行きます=いきます=aller (poli);。==|Je vais à Kyoto.
E 七時=しちじ=7 heures;に=に=à (moment);起きます=おきます=se lever (poli);。==|Je me lève à 7 heures.
E 公園=こうえん=parc;で=で=dans (lieu de l'action);遊びます=あそびます=jouer (poli);。==|Je joue au parc.
E 電車=でんしゃ=train;で=で=avec, en;行きます=いきます=aller (poli);。==|J'y vais en train.
! 公園に行きます : je vais au parc. 公園で遊びます : je joue au parc. Le mouvement prend に, l'action prend で.
Q 水＿飲みます。Quelle particule ?|を|で|に|L'eau est ce qu'on boit : c'est l'objet.
Q 駅＿行きます。Quelle particule ?|に|を|で|La gare est la destination.
Q 家＿食べます。Quelle particule ?|で|を|へ|La maison est le lieu où l'on mange.
# ga|Premiers pas|が, あります et います : il y a
T Pour dire « il y a », le japonais utilise deux verbes. あります pour les choses, います pour les personnes et les animaux.
T Ce qui existe est marqué par が. L'endroit est marqué par に.
E 駅前=えきまえ=devant la gare;に=に=à (lieu);銀行=ぎんこう=banque;が=が=sujet;あります=あります=il y a (chose);。==|Devant la gare, il y a une banque.
E 公園=こうえん=parc;に=に=à (lieu);犬=いぬ=chien;が=が=sujet;います=います=il y a (être vivant);。==|Il y a un chien dans le parc.
E 時間=じかん=temps;が=が=sujet;ありません=ありません=il n'y a pas;。==|Je n'ai pas le temps.
E 雨=あめ=pluie;が=が=sujet;降って=ふって=tomber (forme en て);います=います=être en train de;。==|Il pleut.
! が sert aussi avec « aimer », « comprendre » et « pouvoir » : 日本語が分かります, je comprends le japonais.
Q 猫が＿。Que choisir ?|います|あります|です|Un chat est vivant : います.
Q お金が＿。Que choisir ?|あります|います|でした|L'argent est une chose : あります.
Q Dans 公園に犬がいます, que marque に ?|L'endroit|Le chien|Le verbe|に marque le lieu où se trouve le chien.
# nomoto|Premiers pas|の, も et と : relier les mots
T の relie deux noms. L'ordre est inverse du français : 私の本, « de moi, le livre ».
T も veut dire « aussi » et remplace は. と veut dire « et » entre deux noms, ou « avec » quelqu'un.
E 私=わたし=moi;の=の=de (lien);鞄=かばん=sac;です=です=c'est;。==|C'est mon sac.
E 日本=にほん=Japon;の=の=de (lien);車=くるま=voiture;です=です=c'est;。==|C'est une voiture japonaise.
E 私=わたし=moi;も=も=aussi;行きます=いきます=aller (poli);。==|Moi aussi, j'y vais.
E パン=パン=pain;と=と=et;卵=たまご=œuf;を=を=objet (se dit o);食べます=たべます=manger (poli);。==|Je mange du pain et des œufs.
E 友達=ともだち=ami;と=と=avec;行きます=いきます=aller (poli);。==|J'y vais avec un ami.
! と relie seulement des noms. Pour relier deux actions, on utilise la forme en て.
Q Comment dire « la clé de l'hôtel » ?|ホテルの鍵|鍵のホテル|ホテルと鍵|Le possesseur vient d'abord.
Q Que veut dire 私も。?|Moi aussi.|Avec moi.|C'est à moi.|も = aussi.
Q 友達＿映画を見ます。« Avec un ami »|と|の|も|と = avec.
# question|Premiers pas|Poser une question
T Pour poser une question polie, ajoute か à la fin. L'ordre des mots ne change pas.
T Les mots interrogatifs restent à la place de la réponse attendue.
E 駅=えき=gare;は=は=thème (se dit wa);どこ=どこ=où;です=です=c'est;か=か=question;。==|Où est la gare ?
E これ=これ=ceci;は=は=thème (se dit wa);何=なん=quoi;です=です=c'est;か=か=question;。==|Qu'est-ce que c'est ?
E いくら=いくら=combien (prix);です=です=c'est;か=か=question;。==|Combien ça coûte ?
E 何時=なんじ=quelle heure;です=です=c'est;か=か=question;。==|Quelle heure est-il ?
E 誰=だれ=qui;が=が=sujet;来ます=きます=venir (poli);か=か=question;。==|Qui vient ?
E いつ=いつ=quand;行きます=いきます=aller (poli);か=か=question;。==|Quand y vas-tu ?
! À l'écrit, une question polie finit souvent par un point : か suffit, le « ? » n'est pas obligatoire.
Q Comment transformer 駅です en question ?|駅ですか|か駅です|駅かです|か se met tout à la fin.
Q Que veut dire どこ ?|Où|Quand|Qui|いつ = quand, 誰 = qui.
Q Dans un magasin, comment demander le prix ?|いくらですか|何時ですか|どこですか|いくら demande un prix.
# kore|Premiers pas|Ceci, cela, ici, là-bas
T Le japonais distingue trois distances : こ près de moi, そ près de toi, あ loin de nous deux. ど sert à poser la question.
T これ s'utilise seul. この se met devant un nom : この本, « ce livre ».
E これ=これ=ceci;を=を=objet (se dit o);ください=ください=donnez-moi, s'il vous plaît;。==|Donnez-moi ceci, s'il vous plaît.
E この=この=ce;電車=でんしゃ=train;は=は=thème (se dit wa);東京=とうきょう=Tokyo;に=に=vers;行きます=いきます=aller (poli);か=か=question;。==|Ce train va-t-il à Tokyo ?
E ここ=ここ=ici;は=は=thème (se dit wa);禁煙=きんえん=interdit de fumer;です=です=c'est;。==|Il est interdit de fumer ici.
E 出口=でぐち=sortie;は=は=thème (se dit wa);あそこ=あそこ=là-bas;です=です=c'est;。==|La sortie est là-bas.
! これ本 n'existe pas. Devant un nom, c'est toujours この, その ou あの.
Q « Ce restaurant » se dit…|この店|これ店|ここ店|Devant un nom : この.
Q Quelque chose de loin pour nous deux :|あれ|これ|それ|あ = loin des deux personnes.
Q Que veut dire ここ ?|Ici|Là-bas|Où|あそこ = là-bas, どこ = où.
# groupes|Les verbes|Les trois groupes de verbes|g:groupe
T Tous les verbes du dictionnaire finissent par un son en « u ». Pour les conjuguer, il faut connaître leur groupe.
T Groupe 1 : la dernière syllabe change de voyelle. 飲む devient 飲みます.
T Groupe 2 : finit par る après un son « i » ou « e ». On retire る. 食べる devient 食べます.
T Groupe 3 : seulement する (faire) et 来る (venir), et les verbes formés avec する.
E 飲む=のむ=boire (groupe 1);→==;飲みます=のみます=boire (poli)|Groupe 1 : む devient み.
E 食べる=たべる=manger (groupe 2);→==;食べます=たべます=manger (poli)|Groupe 2 : る disparaît.
E する=する=faire (groupe 3);→==;します=します=faire (poli)|Groupe 3 : à apprendre par cœur.
! Quelques verbes ont l'air du groupe 2 mais sont du groupe 1 : 入る (はいる), 帰る (かえる), 走る (はしる). Il faut les retenir.
# masu|Les verbes|La forme polie en ます|f:poli,negp
T ます est la forme polie, utile avec tout le monde. Elle sert pour le présent, l'habitude et le futur : le japonais n'a pas de futur séparé.
T Groupe 1 : la dernière syllabe passe en « i », puis ます. Groupe 2 : retire る, ajoute ます. Le négatif poli est ません.
E 毎日=まいにち=tous les jours;、==;水=みず=eau;を=を=objet (se dit o);飲みます=のみます=boire (poli);。==|Je bois de l'eau tous les jours.
E 明日=あした=demain;、==;京都=きょうと=Kyoto;に=に=vers;行きます=いきます=aller (poli);。==|Demain, j'irai à Kyoto.
E 肉=にく=viande;は=は=thème (se dit wa);食べません=たべません=ne pas manger (poli);。==|Je ne mange pas de viande.
! する donne します. 来る donne 来ます, qui se lit きます.
Q 書く à la forme polie :|書きます|書くます|書かます|く passe à き.
Q 見る à la forme polie :|見ます|見ります|見るます|Groupe 2 : る disparaît.
Q Que veut dire 行きません ?|Je n'y vais pas|J'y suis allé|Allons-y|ません = négatif poli.
# nai|Les verbes|Le négatif en ない|f:neg
T ない est le négatif familier, entre amis ou en famille. On le retrouve dans beaucoup d'autres formes.
T Groupe 1 : la dernière syllabe passe en « a », puis ない. Groupe 2 : retire る, ajoute ない.
E 今日=きょう=aujourd'hui;は=は=thème (se dit wa);行かない=いかない=ne pas aller;。==|Aujourd'hui, je n'y vais pas.
E テレビ=テレビ=télévision;は=は=thème (se dit wa);見ない=みない=ne pas regarder;。==|Je ne regarde pas la télé.
E 何も=なにも=rien;買わない=かわない=ne pas acheter;。==|Je n'achète rien.
! Les verbes en う passent à わ, pas à あ : 買う donne 買わない. Et le négatif de ある est simplement ない.
Q 飲む au négatif :|飲まない|飲みない|飲むない|む passe à ま.
Q 買う au négatif :|買わない|買あない|買いない|う passe à わ.
Q ある au négatif :|ない|あらない|ありない|C'est une exception.
# passe|Les verbes|Le passé et le passé négatif|f:passep,passe,passen
T Forme polie : ます devient ました. C'est le plus simple, commence par là.
T Forme familière : groupe 2, retire る et ajoute た. Groupe 1, la fin change : く devient いた, む, ぶ et ぬ deviennent んだ, う, つ et る deviennent った, す devient した, ぐ devient いだ.
T Passé négatif familier : ない devient なかった.
E 昨日=きのう=hier;、==;京都=きょうと=Kyoto;に=に=vers;行きました=いきました=être allé (poli);。==|Hier, je suis allé à Kyoto.
E 映画=えいが=film;を=を=objet (se dit o);見た=みた=avoir regardé;。==|J'ai vu un film.
E 本=ほん=livre;を=を=objet (se dit o);読んだ=よんだ=avoir lu;。==|J'ai lu un livre.
E 何も=なにも=rien;食べなかった=たべなかった=ne pas avoir mangé;。==|Je n'ai rien mangé.
! 行く est une exception : 行った, et pas 行いた.
Q « J'ai mangé », poli :|食べました|食べます|食べません|ました = passé poli.
Q 読む au passé familier :|読んだ|読みた|読った|む devient んだ.
Q Que veut dire 買わなかった ?|Je n'ai pas acheté|Je n'achète pas|J'ai acheté|なかった = passé négatif.
# te|Les verbes|La forme en て et ください|f:te
T La forme en て sert à demander, à enchaîner deux actions, ou à dire « être en train de ». Elle se forme comme le passé en た, avec て à la place.
T Verbe en て + ください : « faites…, s'il vous plaît ». Tu la verras partout sur les affiches.
E ここ=ここ=ici;に=に=à (lieu);名前=なまえ=nom;を=を=objet (se dit o);書いて=かいて=écrire (forme en て);ください=ください=s'il vous plaît;。==|Écrivez votre nom ici, s'il vous plaît.
E 起きて=おきて=se lever (forme en て);、==;水=みず=eau;を=を=objet (se dit o);飲みます=のみます=boire (poli);。==|Je me lève et je bois de l'eau.
E 本=ほん=livre;を=を=objet (se dit o);読んで=よんで=lire (forme en て);います=います=être en train de;。==|Je suis en train de lire un livre.
! 開いています sur une porte veut dire « c'est ouvert » : て + います décrit aussi un état.
Q 待つ + ください :|待ってください|待てください|待ちてください|つ devient って.
Q 押す à la forme en て :|押して|押って|押いて|す devient して.
Q Que veut dire 食べています ?|Je suis en train de manger|J'ai mangé|Mangez, s'il vous plaît|て + います = en train de.
# naide|Les verbes|Demander de ne pas faire : ないでください|f:naide
T Prends le négatif en ない, ajoute でください. C'est la phrase type des panneaux polis.
E ここ=ここ=ici;に=に=à (lieu);入らないで=はいらないで=sans entrer;ください=ください=s'il vous plaît;。==|N'entrez pas ici, s'il vous plaît.
E ゴミ=ゴミ=déchets;を=を=objet (se dit o);捨てないで=すてないで=sans jeter;ください=ください=s'il vous plaît;。==|Ne jetez pas de déchets, s'il vous plaît.
E 写真=しゃしん=photo;を=を=objet (se dit o);撮らないで=とらないで=sans photographier;ください=ください=s'il vous plaît;。==|Ne prenez pas de photos, s'il vous plaît.
! Un panneau plus sec utilise 禁止 (interdit) : 撮影禁止 dit la même chose, sans politesse.
Q Que demande 触らないでください ? (触る = toucher)|De ne pas toucher|De toucher doucement|De se laver les mains|ないでください = ne faites pas.
Q 押す + « ne… pas, s'il vous plaît » :|押さないでください|押しないでください|押してください|す passe à さ avant ない.
Q Quel mot rend la demande polie ?|ください|ない|禁止|ください = s'il vous plaît.
# tai|Les verbes|Dire ce qu'on veut : たい|f:tai
T Remplace ます par たい : « je veux… ». Pour rester poli, ajoute です.
E 寿司=すし=sushi;が=が=objet du désir;食べたい=たべたい=vouloir manger;です=です=(politesse);。==|Je voudrais manger des sushis.
E 日本=にほん=Japon;に=に=vers;行きたい=いきたい=vouloir aller;。==|Je veux aller au Japon.
E 水=みず=eau;が=が=objet du désir;飲みたい=のみたい=vouloir boire;です=です=(politesse);。==|J'aimerais boire de l'eau.
! たい parle surtout de tes propres envies. Pour les envies d'une autre personne, on emploie une autre tournure.
Q 飲みます → « je veux boire » :|飲みたい|飲むたい|飲みますたい|たい remplace ます.
Q « Je veux aller à Kyoto »|京都に行きたい|京都に行った|京都に行かない|たい = envie.
Q Comment rendre 食べたい plus poli ?|食べたいです|食べたいます|食べたくだ|On ajoute です.
# pouvoir|Les verbes|Dire ce qu'on peut faire|f:pot
T Groupe 1 : la dernière syllabe passe en « e », puis る. 読む devient 読める, « pouvoir lire ». Groupe 2 : retire る, ajoute られる.
T する devient できる. L'objet prend souvent が au lieu de を.
E 漢字=かんじ=kanji;が=が=objet du verbe pouvoir;読める=よめる=pouvoir lire;。==|Je peux lire les kanji.
E カード=カード=carte;が=が=objet du verbe pouvoir;使えます=つかえます=pouvoir utiliser (poli);か=か=question;。==|Est-ce qu'on peut payer par carte ?
E 予約=よやく=réservation;が=が=objet du verbe pouvoir;できます=できます=pouvoir faire (poli);。==|On peut réserver.
! À l'oral, tu entendras 食べれる au lieu de 食べられる. C'est courant, mais familier.
Q 話す → « pouvoir parler »|話せる|話さる|話される|す passe à せ, puis る.
Q する → « pouvoir faire »|できる|すれる|しられる|C'est irrégulier.
Q Que demande 使えますか ?|Est-ce qu'on peut l'utiliser ?|Voulez-vous l'utiliser ?|L'avez-vous utilisé ?|使える = pouvoir utiliser.
# si|Les verbes|Dire « si » : ば et たら|f:ba,tara
T たら se forme avec le passé en た, plus ら : 降った donne 降ったら. Il veut dire « si » ou « quand ». C'est le plus utile à l'oral.
T ば : groupe 1, la dernière syllabe passe en « e », puis ば. Groupe 2, retire る et ajoute れば. Il insiste sur la condition. La partie « si » se place avant le résultat.
E 雨=あめ=pluie;が=が=sujet;降ったら=ふったら=s'il tombe;、==;帰ります=かえります=rentrer (poli);。==|S'il pleut, je rentre.
E 駅=えき=gare;で=で=à (lieu);聞けば=きけば=si on demande;、==;分かります=わかります=comprendre, savoir;。==|Si tu demandes à la gare, tu sauras.
! Pour une demande (« si tu viens, appelle-moi »), utilise たら. ば sonne souvent mal devant ください.
Q 食べる avec たら :|食べたら|食べるたら|食べれら|Passé 食べた + ら.
Q 行く avec ば :|行けば|行くば|行かば|く passe à け.
Q Que veut dire 降ったら ?|S'il pleut|Il a plu|Il ne pleut pas|た + ら = si, quand.
# proposer|Les verbes|Proposer : 食べよう, 行こう|f:vol
T C'est « allons », « faisons », entre amis. Groupe 1 : la dernière syllabe passe en « o », puis う. Groupe 2 : retire る, ajoute よう.
T La version polie est ましょう.
E 一緒に=いっしょに=ensemble;食べよう=たべよう=mangeons;。==|Mangeons ensemble.
E 海=うみ=mer;に=に=vers;行こう=いこう=allons;。==|Allons à la mer.
E 行きましょう=いきましょう=allons-y (poli);。==|Allons-y.
! する donne しよう. 来る donne 来よう, qui se lit こよう.
Q 飲む → « buvons »|飲もう|飲むよう|飲めう|む passe à も, puis う.
Q La version polie de 行こう :|行きましょう|行きました|行きません|ましょう = proposition polie.
Q 見る → « regardons »|見よう|見ろう|見るう|Groupe 2 : よう.
# passif|Les verbes|Le passif, pour le reconnaître|f:pas
T Il dit que quelque chose est fait par quelqu'un d'autre. Groupe 1 : la dernière syllabe passe en « a », puis れる. Groupe 2 : retire る, ajoute られる.
T Au début, apprends surtout à le reconnaître en lisant.
E この=この=ce;言葉=ことば=mot;は=は=thème (se dit wa);よく=よく=souvent;使われる=つかわれる=être utilisé;。==|Ce mot est souvent utilisé.
E 名前=なまえ=nom;を=を=objet (se dit o);聞かれる=きかれる=se faire demander;。==|On me demande mon nom.
! Au groupe 2, le passif et « pouvoir » s'écrivent pareil : 食べられる. Le contexte décide.
Q 使う au passif :|使われる|使える|使います|う passe à わ, puis れる.
Q Que veut dire 呼ばれる ?|Être appelé|Pouvoir appeler|Vouloir appeler|呼べる = pouvoir appeler.
Q 食べられる peut vouloir dire…|Pouvoir manger ou être mangé|Seulement être mangé|Vouloir manger|Les deux formes sont identiques au groupe 2.
# adji|Les adjectifs|Les adjectifs en い
T Ils finissent par い et se mettent devant le nom, sans rien ajouter : 高い店, « un magasin cher ».
T Ils se conjuguent. Négatif : い devient くない. Passé : い devient かった.
E この=この=ce;店=みせ=magasin, restaurant;は=は=thème (se dit wa);安い=やすい=pas cher;です=です=être (poli);。==|Ce restaurant n'est pas cher.
E 高くない=たかくない=pas cher (négatif de « cher »);です=です=(politesse);。==|Ce n'est pas cher.
E おいしかった=おいしかった=c'était bon;です=です=(politesse);。==|C'était délicieux.
E 新しい=あたらしい=nouveau;店=みせ=magasin;です=です=c'est;。==|C'est un nouveau magasin.
! いい (bien) est irrégulier : le négatif est よくない, le passé よかった.
Q 安い au négatif :|安くない|安いない|安じゃない|い devient くない.
Q « C'était cher »|高かったです|高いでした|高くないです|Le passé est dans l'adjectif, pas dans です.
Q いい au passé :|よかった|いかった|いいかった|C'est l'exception à retenir.
# adjna|Les adjectifs|Les adjectifs en な
T Ils se comportent comme des noms. Devant un nom, on ajoute な : 静かな町, « une ville calme ».
T À la fin, on garde です. Négatif : じゃないです. Passé : でした.
E ここ=ここ=ici;は=は=thème (se dit wa);静か=しずか=calme;です=です=c'est;。==|C'est calme ici.
E 静かな=しずかな=calme (devant un nom);町=まち=ville;です=です=c'est;。==|C'est une ville calme.
E 有名な=ゆうめいな=célèbre (devant un nom);寺=てら=temple;です=です=c'est;。==|C'est un temple célèbre.
E 魚=さかな=poisson;が=が=objet du goût;好き=すき=aimé;です=です=être;。==|J'aime le poisson.
! きれい (joli, propre) et 嫌い (きらい, détesté) finissent par い, mais ce sont des adjectifs en な.
Q « Une ville célèbre »|有名な町|有名い町|有名町|On ajoute な devant le nom.
Q 静か au négatif :|静かじゃないです|静かくないです|静かないです|Comme un nom : じゃない.
Q きれい est un adjectif…|en な|en い|C'est un verbe|きれいな町 : malgré son い final.
# nombres|Les nombres|Compter de 1 à 10 000|g:nombre
T Les nombres se construisent comme des briques. 23 se dit « deux-dix-trois » : 二十三.
W 一=いち=1;二=に=2;三=さん=3;四=よん=4;五=ご=5;六=ろく=6;七=なな=7;八=はち=8;九=きゅう=9;十=じゅう=10;百=ひゃく=100;千=せん=1 000;一万=いちまん=10 000
E 二十三=にじゅうさん=23|2 × 10 + 3
E 四百五十=よんひゃくごじゅう=450|4 × 100 + 5 × 10
E 三百=さんびゃく=300|La prononciation change : byaku.
E 六百=ろっぴゃく=600|La prononciation change : roppyaku.
E 八百=はっぴゃく=800|La prononciation change : happyaku.
E 三千=さんぜん=3 000|La prononciation change : zen.
E 八千=はっせん=8 000|La prononciation change : hassen.
! Le japonais compte par paquets de 10 000. 100 000 se dit « dix fois 10 000 » : 十万. 4, 7 et 9 ont deux lectures : よん ou し, なな ou しち, きゅう ou く.
# prix|Les nombres|Lire un prix|g:prix
T 円 (えん) veut dire yen et se place après le nombre. Les menus traditionnels écrivent les prix en kanji.
T 税込 : taxe comprise. 税抜 ou 税別 : taxe non comprise, il faudra ajouter la taxe à la caisse.
E 八百円=はっぴゃくえん=800 yens|800 yens
E 千二百円=せんにひゃくえん=1 200 yens|1 200 yens
E いくら=いくら=combien;です=です=c'est;か=か=question;。==|Combien ça coûte ?
E 税込み=ぜいこみ=taxe comprise;九百円=きゅうひゃくえん=900 yens|900 yens taxe comprise
! 1 000 se dit 千 tout seul, sans 一 devant. Mais 10 000 se dit 一万, avec 一.
# compter|Les nombres|Compter des objets et des personnes
T En japonais, on ajoute un petit mot après le nombre selon ce qu'on compte. Pour débuter, la série en つ dépanne pour presque tous les objets.
W 一つ=ひとつ=un (objet);二つ=ふたつ=deux (objets);三つ=みっつ=trois (objets);四つ=よっつ=quatre (objets);五つ=いつつ=cinq (objets);一人=ひとり=une personne;二人=ふたり=deux personnes;三人=さんにん=trois personnes;四人=よにん=quatre personnes;一枚=いちまい=un (objet plat, billet);二枚=にまい=deux (objets plats, billets);一本=いっぽん=un (objet long, bouteille);二本=にほん=deux (objets longs, bouteilles)
E これ=これ=ceci;を=を=objet (se dit o);二つ=ふたつ=deux;ください=ください=s'il vous plaît;。==|Deux comme ça, s'il vous plaît.
E ビール=ビール=bière;を=を=objet (se dit o);二本=にほん=deux bouteilles;ください=ください=s'il vous plaît;。==|Deux bouteilles de bière, s'il vous plaît.
E 二人=ふたり=deux personnes;です=です=c'est;。==|Nous sommes deux.
! 一人 et 二人 sont irréguliers : ひとり, ふたり. À partir de trois, c'est nombre + にん, mais quatre se dit よにん, pas よんにん.
# heure|Les nombres|Lire l'heure et les horaires|g:heure
T 時 (じ) = heure, 分 (ふん ou ぷん) = minute, 半 (はん) = et demie. 午前 (ごぜん) = matin, 午後 (ごご) = après-midi.
E 九時=くじ=9 heures;です=です=c'est;。==|Il est 9 heures.
E 四時半=よじはん=4 h 30;です=です=c'est;。==|Il est 4 h 30.
E 午後=ごご=après-midi;三時=さんじ=3 heures|15 heures
E 午前十時=ごぜんじゅうじ=10 heures du matin;から=から=à partir de;午後八時=ごごはちじ=8 heures du soir;まで=まで=jusqu'à|De 10 h à 20 h
! 4 heures se dit よじ, 7 heures しちじ et 9 heures くじ. から = à partir de, まで = jusqu'à : ce sont les deux mots clés d'un horaire.
# date|Les nombres|Jours, mois et dates|g:date
T Le mois est un nombre + 月 (がつ). Le jour est un nombre + 日. Les jours 1 à 10 ont une lecture spéciale, et aussi le 14 (じゅうよっか), le 20 (はつか) et le 24 (にじゅうよっか).
W 月曜日=げつようび=lundi;火曜日=かようび=mardi;水曜日=すいようび=mercredi;木曜日=もくようび=jeudi;金曜日=きんようび=vendredi;土曜日=どようび=samedi;日曜日=にちようび=dimanche;一日=ついたち=le 1er;二日=ふつか=le 2;三日=みっか=le 3;四日=よっか=le 4;五日=いつか=le 5;六日=むいか=le 6;七日=なのか=le 7;八日=ようか=le 8;九日=ここのか=le 9;十日=とおか=le 10;二十日=はつか=le 20
E 四月=しがつ=avril;一日=ついたち=le 1er|Le 1er avril
E 今日=きょう=aujourd'hui;は=は=thème (se dit wa);金曜日=きんようび=vendredi;です=です=c'est;。==|Aujourd'hui, c'est vendredi.
E 定休日=ていきゅうび=jour de fermeture;は=は=thème (se dit wa);火曜日=かようび=mardi;です=です=c'est;。==|Le jour de fermeture est le mardi.
! Sur une vitrine, les jours sont abrégés : 月火水木金土日. Avril, juillet et septembre se lisent しがつ, しちがつ et くがつ.
# panneaux|Lire dehors|Lire un panneau : 禁止, 注意, 中
T Un panneau est souvent un bloc de kanji sans particule. Lis-le en deux morceaux : le sujet, puis l'ordre.
W 禁止=きんし=interdit;注意=ちゅうい=attention;危険=きけん=danger;厳禁=げんきん=strictement interdit;工事中=こうじちゅう=travaux en cours;使用中=しようちゅう=occupé, en cours d'utilisation;故障中=こしょうちゅう=en panne;非常口=ひじょうぐち=sortie de secours;受付=うけつけ=accueil, réception;無料=むりょう=gratuit
E 駐車=ちゅうしゃ=stationnement;禁止=きんし=interdit|Stationnement interdit
E 足元=あしもと=à tes pieds;注意=ちゅうい=attention|Attention à la marche
E 使用=しよう=utilisation;中=ちゅう=en cours|Occupé
! 中 après une activité veut dire « en cours ». Seul, il se lit なか et veut dire « dedans ».
Q Un panneau finit par 禁止. Que retenir ?|C'est interdit|C'est gratuit|C'est en travaux|禁止 = interdiction.
Q 使用中 sur une porte de toilettes :|C'est occupé|C'est libre|C'est en panne|使用 = utilisation, 中 = en cours.
Q 頭上注意 demande de faire attention…|à la tête|aux pieds|au chien|頭上 = au-dessus de la tête.
# vitrine|Lire dehors|Lire une vitrine de magasin
T Quatre mots suffisent pour savoir si tu peux entrer : 営業中 ouvert, 準備中 pas encore ouvert, 定休日 fermé ce jour-là, 閉店 fermé.
W 営業中=えいぎょうちゅう=ouvert;準備中=じゅんびちゅう=en préparation;定休日=ていきゅうび=jour de fermeture;閉店=へいてん=fermeture;開店=かいてん=ouverture;営業時間=えいぎょうじかん=horaires d'ouverture;半額=はんがく=moitié prix;割引=わりびき=réduction;売り切れ=うりきれ=épuisé;現金=げんきん=espèces;免税=めんぜい=détaxe
E 営業時間=えいぎょうじかん=horaires;午前十時=ごぜんじゅうじ=10 h;から=から=à partir de;午後八時=ごごはちじ=20 h;まで=まで=jusqu'à|Ouvert de 10 h à 20 h
E 三割引=さんわりびき=30 % de réduction|30 % de réduction
! 三割引 veut dire 30 % de réduction, et pas « à 30 % du prix ». 割 vaut 10 %.
Q 準備中 sur la porte : tu peux entrer ?|Non, pas encore ouvert|Oui, c'est ouvert|Oui, mais sans payer|準備 = préparation.
Q 五割引, c'est…|50 % de réduction|5 % de réduction|5 articles offerts|Une 割 vaut 10 %.
Q 現金のみ veut dire…|Espèces uniquement|Carte uniquement|Prix réduit|のみ = seulement.
# menu|Lire dehors|Lire un menu
T Un plat se lit souvent « cuisson + ingrédient » ou « ingrédient + type de plat ». Repère d'abord l'ingrédient.
W 焼き=やき=grillé;揚げ=あげ=frit;定食=ていしょく=menu complet;丼=どんぶり=bol de riz garni;鍋=なべ=fondue, marmite;刺身=さしみ=poisson cru en tranches;大盛り=おおもり=grande portion;飲み物=のみもの=boissons;注文=ちゅうもん=commande;会計=かいけい=addition;辛い=からい=épicé;おすすめ=おすすめ=recommandation
E 焼き=やき=grillé;魚=ざかな=poisson;定食=ていしょく=menu complet|Menu poisson grillé
E おすすめ=おすすめ=recommandation;は=は=thème (se dit wa);何=なん=quoi;です=です=c'est;か=か=question;。==|Que me recommandez-vous ?
E お会計=おかいけい=addition;お願いします=おねがいします=s'il vous plaît;。==|L'addition, s'il vous plaît.
! Collé derrière un autre mot, 丼 se lit souvent どん : 牛丼, ぎゅうどん. De même, 魚 devient ざかな dans 焼き魚.
Q 焼き鳥 : quel est l'ingrédient ?|鳥, la volaille|焼き, le bœuf|鳥, le poisson|焼き = grillé, 鳥 = volaille.
Q Tu as très faim. Tu cherches…|大盛り|飲み物|会計|大盛り = grande portion.
Q 牛丼 est…|un bol de riz au bœuf|une fondue de porc|un poisson cru|牛 = bœuf, 丼 = bol de riz garni.
# v-manger|Vocabulaire|La nourriture
W 肉=にく=viande;魚=さかな=poisson;野菜=やさい=légumes;卵=たまご=œuf;ご飯=ごはん=riz cuit, repas;パン=パン=pain;果物=くだもの=fruits;りんご=りんご=pomme;塩=しお=sel;砂糖=さとう=sucre;豆腐=とうふ=tofu;米=こめ=riz (cru)
# v-boire|Vocabulaire|Les boissons
W 水=みず=eau;お茶=おちゃ=thé (vert);コーヒー=コーヒー=café;紅茶=こうちゃ=thé noir;牛乳=ぎゅうにゅう=lait;ジュース=ジュース=jus, soda;ビール=ビール=bière;お酒=おさけ=alcool, saké;氷=こおり=glace, glaçons;お湯=おゆ=eau chaude
# v-famille|Vocabulaire|La famille et les gens
T Ces mots servent à parler de ta propre famille. Pour celle des autres, on dit par exemple お父さん (おとうさん) et お母さん (おかあさん).
W 家族=かぞく=famille;父=ちち=père (le mien);母=はは=mère (la mienne);兄=あに=grand frère (le mien);姉=あね=grande sœur (la mienne);弟=おとうと=petit frère;妹=いもうと=petite sœur;夫=おっと=mari;妻=つま=épouse;子供=こども=enfant;友達=ともだち=ami;人=ひと=personne
# v-corps|Vocabulaire|Le corps
W 頭=あたま=tête;目=め=œil;耳=みみ=oreille;口=くち=bouche;鼻=はな=nez;手=て=main;足=あし=pied, jambe;お腹=おなか=ventre;背中=せなか=dos;歯=は=dent;喉=のど=gorge
# v-couleurs|Vocabulaire|Les couleurs
T Quatre couleurs de base sont des adjectifs en い : 赤い, 青い, 白い et 黒い. 黄色い et 茶色い aussi. Les autres sont des noms : on ajoute の devant un nom.
W 赤い=あかい=rouge;青い=あおい=bleu;白い=しろい=blanc;黒い=くろい=noir;黄色い=きいろい=jaune;茶色い=ちゃいろい=marron;緑=みどり=vert;紫=むらさき=violet
# v-maison|Vocabulaire|La maison
W 家=いえ=maison;部屋=へや=pièce, chambre;台所=だいどころ=cuisine;風呂=ふろ=bain;窓=まど=fenêtre;ドア=ドア=porte;机=つくえ=bureau;椅子=いす=chaise;鍵=かぎ=clé;電気=でんき=électricité, lumière;庭=にわ=jardin
# v-ville|Vocabulaire|La ville
W 駅=えき=gare;店=みせ=magasin;銀行=ぎんこう=banque;病院=びょういん=hôpital;郵便局=ゆうびんきょく=bureau de poste;学校=がっこう=école;公園=こうえん=parc;交番=こうばん=poste de police de quartier;寺=てら=temple bouddhiste;神社=じんじゃ=sanctuaire shintō;橋=はし=pont;道=みち=chemin, route
# v-transports|Vocabulaire|Les transports
W 電車=でんしゃ=train;地下鉄=ちかてつ=métro;新幹線=しんかんせん=train à grande vitesse;バス=バス=bus;タクシー=タクシー=taxi;車=くるま=voiture;自転車=じてんしゃ=vélo;飛行機=ひこうき=avion;船=ふね=bateau;切符=きっぷ=billet
# v-directions|Vocabulaire|Les directions
W 右=みぎ=droite;左=ひだり=gauche;上=うえ=dessus, haut;下=した=dessous, bas;前=まえ=devant;後ろ=うしろ=derrière;中=なか=dedans;外=そと=dehors;隣=となり=à côté;北=きた=nord;南=みなみ=sud;東=ひがし=est;西=にし=ouest
# v-temps|Vocabulaire|Hier, aujourd'hui, demain
W 今=いま=maintenant;今日=きょう=aujourd'hui;明日=あした=demain;昨日=きのう=hier;朝=あさ=matin;昼=ひる=midi, journée;夜=よる=soir, nuit;毎日=まいにち=tous les jours;今週=こんしゅう=cette semaine;来週=らいしゅう=la semaine prochaine;先週=せんしゅう=la semaine dernière;今年=ことし=cette année
# v-meteo|Vocabulaire|La météo
W 天気=てんき=temps, météo;晴れ=はれ=beau temps;雨=あめ=pluie;雪=ゆき=neige;風=かぜ=vent;雲=くも=nuage;暑い=あつい=chaud (météo);寒い=さむい=froid (météo);台風=たいふう=typhon;地震=じしん=tremblement de terre
# v-animaux|Vocabulaire|Les animaux
W 犬=いぬ=chien;猫=ねこ=chat;鳥=とり=oiseau;馬=うま=cheval;牛=うし=vache, bœuf;豚=ぶた=cochon;虫=むし=insecte;熊=くま=ours;猿=さる=singe;鹿=しか=cerf
# v-vetements|Vocabulaire|Les vêtements
W 服=ふく=vêtement;靴=くつ=chaussures;靴下=くつした=chaussettes;帽子=ぼうし=chapeau, casquette;上着=うわぎ=veste;シャツ=シャツ=chemise;ズボン=ズボン=pantalon;鞄=かばん=sac;傘=かさ=parapluie;眼鏡=めがね=lunettes
# v-voyage|Vocabulaire|L'hôtel et le voyage
W ホテル=ホテル=hôtel;旅館=りょかん=auberge japonaise;予約=よやく=réservation;荷物=にもつ=bagage;地図=ちず=plan, carte;空港=くうこう=aéroport;朝食=ちょうしょく=petit-déjeuner;温泉=おんせん=source chaude;観光=かんこう=tourisme;お土産=おみやげ=souvenir, cadeau
`;
const LECONS = [];
{
  const segs = (s) => s.split(';').map((x) => { const [t, k, m] = x.split('='); return { t, k, m }; });
  for (const l of LECONS_TXT.trim().split('\n')) {
    const c = l[0], r = l.slice(2), d = LECONS[LECONS.length - 1];
    if (c === '#') {
      const [id, cat, titre, opt = ''] = r.split('|');
      LECONS.push({ id, cat, titre, formes: opt.startsWith('f:') ? opt.slice(2).split(',') : [], gen: opt.startsWith('g:') ? opt.slice(2) : '', corps: [], mots: [], q: [] });
    } else if (c === 'T' || c === '!') d.corps.push({ c, t: r });
    else if (c === 'E') { const i = r.lastIndexOf('|'); d.corps.push({ c, segs: segs(r.slice(0, i)), fr: r.slice(i + 1) }); }
    else if (c === 'W') { d.mots = segs(r); d.corps.push({ c }); }
    else if (c === 'Q') { const [q, ok, a, b, ex] = r.split('|'); d.q.push({ q, ok, opts: [ok, a, b], ex }); }
  }
}
const LECON = Object.fromEntries(LECONS.map((l) => [l.id, l]));
const LECON_FORME = Object.fromEntries(LECONS.flatMap((l) => l.formes.map((f) => [f, l.id])));

/* Nombres : écriture et lecture */
const CH = '〇一二三四五六七八九', CK = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
function nombre(n) { // de 1 à 99 999
  let t = '', k = '';
  const m = Math.floor(n / 10000), s = Math.floor(n / 1000) % 10, c = Math.floor(n / 100) % 10, d = Math.floor(n / 10) % 10, u = n % 10;
  if (m) { t += CH[m] + '万'; k += CK[m] + 'まん'; }
  if (s) { t += (s > 1 ? CH[s] : '') + '千'; k += { 1: 'せん', 3: 'さんぜん', 8: 'はっせん' }[s] || CK[s] + 'せん'; }
  if (c) { t += (c > 1 ? CH[c] : '') + '百'; k += { 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }[c] || CK[c] + 'ひゃく'; }
  if (d) { t += (d > 1 ? CH[d] : '') + '十'; k += (d > 1 ? CK[d] : '') + 'じゅう'; }
  if (u) { t += CH[u]; k += CK[u]; }
  return { t, k };
}
const HK = ['', 'いち', 'に', 'さん', 'よ', 'ご', 'ろく', 'しち', 'はち', 'く', 'じゅう', 'じゅういち', 'じゅうに'];
const MOIS = ['', 'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
// Ce que donneraient les mauvaises réponses en japonais : question > réponse|japonais|lecture
const AUTRES = {};
for (const x of `
Que veut dire 駅です。?
C'était la gare.|駅でした。|えきでした。
Où est la gare ?|駅はどこですか。|えきはどこですか。
Que veut dire トイレは二階です。?
Il y a deux toilettes.|トイレは二つあります。|トイレはふたつあります。
Où sont les toilettes ?|トイレはどこですか。|トイレはどこですか。
Que veut dire 私も。?
Avec moi.|私と。|わたしと。
C'est à moi.|私のです。|わたしのです。
Que veut dire どこ ?
Quand|いつ|いつ
Qui|誰|だれ
Que veut dire ここ ?
Là-bas|あそこ|あそこ
Où|どこ|どこ
Que veut dire 行きません ?
J'y suis allé|行きました|いきました
Allons-y|行きましょう|いきましょう
Que veut dire 買わなかった ?
Je n'achète pas|買わない|かわない
J'ai acheté|買った|かった
Que veut dire 食べています ?
J'ai mangé|食べました|たべました
Mangez, s'il vous plaît|食べてください|たべてください
Que demande 触らないでください ? (触る = toucher)
De toucher doucement|優しく触ってください|やさしくさわってください
De se laver les mains|手を洗ってください|てをあらってください
Que demande 使えますか ?
Voulez-vous l'utiliser ?|使いたいですか|つかいたいですか
L'avez-vous utilisé ?|使いましたか|つかいましたか
Que veut dire 降ったら ?
Il a plu|降った|ふった
Il ne pleut pas|降らない|ふらない
Que veut dire 呼ばれる ?
Pouvoir appeler|呼べる|よべる
Vouloir appeler|呼びたい|よびたい
食べられる peut vouloir dire…
Vouloir manger|食べたい|たべたい
Un panneau finit par 禁止. Que retenir ?
C'est gratuit|無料|むりょう
C'est en travaux|工事中|こうじちゅう
使用中 sur une porte de toilettes :
C'est libre|空き|あき
C'est en panne|故障中|こしょうちゅう
頭上注意 demande de faire attention…
aux pieds|足元注意|あしもとちゅうい
au chien|犬に注意|いぬにちゅうい
準備中 sur la porte : tu peux entrer ?
Oui, c'est ouvert|営業中|えいぎょうちゅう
Oui, mais sans payer|入場無料|にゅうじょうむりょう
五割引, c'est…
5 % de réduction|5%引き|ごパーセントびき
現金のみ veut dire…
Carte uniquement|カードのみ|カードのみ
Prix réduit|値下げ|ねさげ
牛丼 est…
une fondue de porc|豚鍋|ぶたなべ
un poisson cru|刺身|さしみ
`.trim().split('\n')) { const r = x.split('|'); if (r.length === 1) AUTRES['_'] = AUTRES[x] = {}; else AUTRES['_'][r[0]] = [r[1], r[2]]; }
delete AUTRES['_'];
if (typeof module !== 'undefined') module.exports = { AUTRES, LECONS, nombre, HK, MOIS };
