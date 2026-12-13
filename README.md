# Ambul'heure

Une appli pour faire son relevé du temps de travail. Elle calcule les heures normales, les heures sup à 25 % et à 50 % (par semaine ou sur un cycle de 2 semaines) et les primes repas. Elle imprime aussi la feuille de la semaine.

Les heures restent sur le téléphone de chaque personne. Rien n'est envoyé sur internet.

## Mettre l'appli en ligne avec GitHub Pages

1. Crée un dépôt public sur GitHub, nommé `ambulheure`.
2. Envoie tous les fichiers de ce dossier à la racine du dépôt (bouton « Add file » puis « Upload files »).
3. Va dans **Settings → Pages**. Sous « Branch », choisis `main` et le dossier `/ (root)`, puis clique sur **Save**.
4. Une à deux minutes plus tard, l'appli est en ligne à cette adresse : `https://TON-PSEUDO.github.io/ambulheure/`

Tu n'as plus qu'à envoyer ce lien aux collègues.

## L'installer sur son téléphone

- **iPhone (Safari)** : ouvre le lien, touche le bouton Partager, puis « Sur l'écran d'accueil ».
- **Android (Chrome)** : ouvre le lien, touche le bouton « Installer l'appli » en haut de la page, ou passe par le menu ⋮ puis « Ajouter à l'écran d'accueil ».

Une fois installée, l'appli s'ouvre comme une vraie appli et marche même sans réseau.

## Mettre à jour l'appli

1. Remplace `index.html` dans le dépôt.
2. Dans `sw.js`, change le numéro de version : `ambulheure-v1` devient `ambulheure-v2`.

Les téléphones prennent la nouvelle version la prochaine fois qu'ils ouvrent l'appli avec du réseau. Les heures déjà saisies sont conservées.

## Les fichiers

- `index.html` : toute l'appli
- `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png` : le nom et l'icône quand on installe l'appli
- `sw.js` : permet à l'appli de marcher sans réseau
- `intro.mp4` : la vidéo d'ouverture (une fois par jour par défaut, réglable dans l'appli)
