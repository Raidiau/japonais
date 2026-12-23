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

1. Remplace les fichiers modifiés sur GitHub.
2. Attends quelques minutes que GitHub publie.
3. Dans l'appli : Progrès, puis « Mettre à jour l'appli ». La progression est conservée.

Garde la même adresse : si tu renommes le dépôt, le téléphone repart d'une progression vide. Fais une sauvegarde avant (Progrès, Copier).

## Ajouter du contenu

- Textes à lire : une ligne par texte dans `lectures.js`.
- Leçons : `lecons.js`, le format est expliqué en haut du fichier.
- Verbes et phrases d'exercice : `verbes.js`.
- Nouveau fichier : ajoute son nom dans `fichiers.js`.

## Sources et licences

- `data/kanji.json` : dérivé de KANJIDIC2 (lectures vérifiées sur la version du 31 octobre 2026), © Electronic Dictionary Research and Development Group, CC BY-SA. Modifications : sélection de 3 065 kanji, sens français, et traduction par Claude des sens qui n'existaient qu'en anglais (dernier champ à 1), et reformulation des sens trompeurs ou incomplets (dernier champ à 2).
  https://www.edrdg.org/edrdg/licence.html
- `data/traits.json` : dérivé de KanjiVG, © Ulrich Apel, CC BY-SA 3.0. Modifications : tracés simplifiés en 8 points par trait.
  https://kanjivg.tagaini.net
- Ces deux fichiers restent sous licence CC BY-SA.
