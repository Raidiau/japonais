# Japonais

Appli personnelle pour apprendre à lire le japonais. Pas de compte, pas de serveur : la progression reste sur le téléphone.

## Mettre l'appli en ligne

1. Sur GitHub, crée un dépôt **public**, par exemple `japonais`.
2. Clique sur « uploading an existing file » et dépose **tout le contenu** de ce dossier, y compris `data`. Valide avec « Commit changes ».
3. Va dans Settings, puis Pages. Source : « Deploy from a branch ». Branche : `main`, dossier : `/ (root)`. Enregistre.
4. Attends quelques minutes. L'adresse sera `https://TON-PSEUDO.github.io/japonais/`.

## Installer sur Android

1. Ouvre cette adresse dans Chrome.
2. Menu ⋮, puis « Ajouter à l'écran d'accueil », puis « Installer ».

## Mettre à jour

1. Sur l'ordinateur, dézippe la nouvelle version et ouvre le dossier `japonais`.
2. Sur GitHub, ouvre ton dépôt, sur la page où tu vois `app.js` et `index.html`.
3. Clique sur « Add file », puis « Upload files ».
4. Sélectionne **tout ce qu'il y a dans** le dossier `japonais` (pas le dossier lui-même) et glisse-le dans la page. Les fichiers du même nom sont remplacés tout seuls.
5. Attends la fin de l'envoi, puis clique sur « Commit changes » en bas.
6. Onglet « Actions » : attends que la dernière ligne ait une coche verte, une à trois minutes en général.
7. Sur le téléphone : Accueil, Progrès, puis « Mettre à jour l'appli ». Elle se relance avec la nouvelle version et ta progression est conservée.

Si l'appli dit « Tu as déjà la dernière version » alors que tu viens d'envoyer des fichiers : la coche verte n'est pas encore là, ou tu as déposé le dossier `japonais` au lieu de son contenu.

Garde la même adresse : si tu renommes le dépôt, le téléphone repart d'une progression vide. Fais une sauvegarde avant (Accueil, Progrès, Copier).

## Ajouter du contenu

- Textes à lire : une ligne par texte dans `lectures.js`.
- Leçons : `lecons.js`, le format est expliqué en haut du fichier.
- Ordre conseillé pour débuter : `parcours.js`. Une nouvelle leçon doit aussi y être ajoutée.
- Verbes et phrases d'exercice : `verbes.js`.
- Phrases et scènes de voyage : `voyage.js`. Kanji à ne pas confondre : `duels.js`.
- Nouveau fichier : ajoute son nom dans `fichiers.js`.

## Sources et licences

- `data/kanji.json` : dérivé de KANJIDIC2 (lectures vérifiées sur la version du 31 octobre 2026), © Electronic Dictionary Research and Development Group, CC BY-SA. Modifications : sélection de 3 065 kanji, sens français, et traduction par Claude des sens qui n'existaient qu'en anglais (dernier champ à 1), et reformulation des sens trompeurs ou incomplets (dernier champ à 2).
  https://www.edrdg.org/edrdg/licence.html
- `data/exemples.json` : dérivé de JMdict, © EDRDG, CC BY-SA. Modifications : sélection d'un mot par lecture, traduction en français par Claude pour les kanji les plus utiles, anglais pour les autres.
- `data/traits.json` : dérivé de KanjiVG, © Ulrich Apel, CC BY-SA 3.0. Modifications : tracés simplifiés en 8 points par trait.
  https://kanjivg.tagaini.net
- Ces trois fichiers restent sous licence CC BY-SA.
