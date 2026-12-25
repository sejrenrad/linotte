# Modifier et reconstruire

[English](../DEVELOPMENT.md) · **Français** · [Retour au README](../../README.fr.md)

Il faut Node 22 ou plus, un JDK et le SDK Android (`build-tools 34.0.0`, `platforms/android-34`), cherché dans `$ANDROID_HOME` ou dans `../android-sdk`.

```
npm install              une seule fois
npm run jouer            jouer dans un navigateur : http://localhost:8123
./build.sh               refaire Linotte.apk
```

Pour publier une mise à jour, augmente `versionCode` et `versionName` dans `android/AndroidManifest.xml`, puis envoie sur `main`. GitHub lance les essais dans les deux langues, fabrique l'APK et, si tout passe et que ce numéro est nouveau, le met à disposition dans les versions (`.github/workflows/build.yml`). Il lui faut deux secrets : `SIGNING_KEY` (la clé, `base64 -w0 android/cle/buissonniere.jks`) et `SIGNING_KEY_PASSWORD` (le contenu de `mot-de-passe.txt`). Sans eux, il fabrique un APK d'essai et ne publie rien.

`./build.sh` crée la clé de signature la première fois, dans `android/cle/`, hors du dépôt. Garde-la et ne la partage pas : sans elle, une nouvelle version ne peut pas remplacer celle déjà installée.

## Les deux langues

Le jeu est écrit en français ; la construction en tire `web/app.js` (français) et `web/app.en.js` (anglais).

- `src/en/donnees/` : questions, devinettes, oiseaux, grilles… écrits pour l'anglais. Chaque fichier remplace celui du même nom dans `src/donnees/`.
- `src/en/textes/` : les textes de chaque script, « français » → « anglais ». `node outils/langue.mjs` dit ce qui manque ou ne sert plus, et la construction s'arrête s'il manque un texte.
- Dans un navigateur, `?langue=en` ou `?langue=fr` choisit la langue. `LANGUE=en npm run tester -- …` essaie la version anglaise.
- `node outils/captures.mjs` prend les captures d'écran du README et de la page de présentation. GitHub les refait à chaque envoi sur `main` : elles montrent toujours le jeu du moment.

Le plus simple à enrichir : les fichiers `src/donnees/questions-*.txt`, `devinettes.txt`, `intrus.txt` et `indices.txt`, une ligne par entrée, sur le modèle des lignes voisines. `npm run tester -- moteurs` signale les entrées mal formées.

Pour un chant : `node outils/cri.mjs merle mon-merle.mp3`, puis sa ligne dans `src/donnees/cris.js`. Une plume va dans `web/img/plumes/` (fond transparent, pointe en haut) et sa ligne dans `src/donnees/plumes.js`, un tableau dans `web/img/tableaux/` et `src/donnees/saisons.js`. Chaque ligne porte l'auteur, la licence et la page d'origine.

Pour un nouveau jeu : un fichier dans `src/jeux/` (sur le modèle de `nid.js` : `resume`, `demo`, `regle`, `jouer`, `enjeu` si l'on y joue contre un oiseau : la phrase qui dit comment on gagne, `but` si l'on y joue seul : le point à savoir que la démonstration ne montre pas), sa ligne dans `src/jeux/index.js`, sa palette dans `src/donnees/cahiers.js`, son papier (`outils/papiers.mjs`) et son paysage (`outils/decors.mjs`, puis `outils/sols.py`).

## Vérifier

Les essais jouent de vraies parties dans un Chromium piloté à distance, sur `http://localhost:8123` :

```
node outils/serveur.mjs 8123 &
chromium --headless=new --remote-debugging-port=9333 --autoplay-policy=no-user-gesture-required \
  --disable-background-timer-throttling --disable-renderer-backgrounding --user-data-dir=/tmp/essai about:blank &
npm run tester -- moteurs        contenus, dictionnaires, grilles, robots (sans navigateur)
npm run tester -- parties 0/3    des parties entières de chaque jeu, à chaque niveau, contre chaque oiseau ;
                                 signale aussi toute consigne de plus de deux lignes
npm run tester -- ecrans 0/1     mise en page (TAILLE=360x640 pour changer d'écran)
npm run tester -- reprise 0/1    quitter et reprendre        singe 0/1 : appuis au hasard
npm run tester -- divers 3/4     promenade, Retour, fichiers locaux, pont Android        sons : niveaux sonores
npm run tester -- doigt 0/8      de vrais touchers sur chaque bouton de chaque jeu : aucun ne doit être recouvert
node outils/gestes.mjs 360x640   glisser, déposer, toucher : de vrais gestes, visés sur ce qui est dessiné
node outils/essai-cris.mjs       un chant s'arrête quand on quitte la page
outils/essai-android.sh          la partie Android, sur Android 7, 11, 14 et 15 simulés
```

## Où est quoi

- `src/` : le jeu, en JavaScript sans bibliothèque. `noyau/` porte ce qui est commun (pages, sons, robots, sauvegarde), `jeux/` un fichier par jeu, `donnees/` les textes et les grilles, `style/` l'habillage.
- `web/` : ce qui part dans l'application (`app.js`, `app.en.js` et `app.css` y sont fabriqués par `outils/construire.mjs`).
- `android/` : la coquille Android, une seule activité qui affiche `web/`.
- `outils/` : fabrication des papiers, des paysages et de la cour de ferme (`decors.mjs`), du grand chêne (`arbre.mjs`) et de ses oiseaux (`mesanges.mjs`), des coquilles d'œufs (`coquilles.mjs`), des oiseaux perchés sur le fil (`percher.py`), des nuages (`nuages.py`), du nid tressé (`couvee.py`), de l'oie du plateau (`oie.py`), du bord fondu des planches et de leurs sols clairs (`fondre.py`), du contour net des oiseaux (`epurer.py`), de l'icône, des grilles et des dictionnaires, et essais. `outils/sources.sh` retélécharge les listes de mots publiques.
- `site/` : la page de présentation, mise en ligne avec la version à jouer dans le navigateur.
- [`PRODUCT.md`](PRODUCT.md) et [`DESIGN.md`](DESIGN.md) : les partis pris du jeu et de son dessin.
