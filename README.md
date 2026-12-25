# Buissonnière

Vingt-huit petits jeux d'esprit au grand air, pour Android : oiseaux, mémoire, lettres, nombres, logique, patience et curiosité.
Seize d'entre eux se jouent contre un oiseau : Pierrot le moineau (distrait), Margot la pie (vive) ou Maître Corbeau (il réfléchit).

Pas de publicité, de compte, de vies, de pièces, de séries à tenir ni de notifications. L'application ne demande aucune permission et fonctionne sans connexion.

**[Télécharger la dernière version](../../releases/latest/download/Buissonniere.apk)** · [toutes les versions](../../releases)

## Installer sur un téléphone

1. Télécharge `Buissonniere.apk` avec le lien ci-dessus, depuis le téléphone, et ouvre-le.
2. Android demande une fois d'autoriser l'installation d'applis inconnues depuis l'appli qui ouvre le fichier : accepte, puis reviens en arrière.
3. Touche « Installer ». Si Play Protect prévient que le développeur est inconnu, c'est normal pour une appli qui ne vient pas du Play Store : « Plus de détails », puis « Installer quand même ».

Une version plus récente s'installe par-dessus l'ancienne : les réglages et les parties en cours sont gardés.

Avec un câble et le débogage USB : `adb install -r Buissonniere.apk`.

Il faut Android 7 ou plus récent, avec un moteur web à jour (« Android System WebView » ou Chrome, version 88 ou plus). S'il est trop ancien, le jeu l'explique et propose le lien vers le Play Store.

**Garde bien le dossier `android/cle/`** (il n'est pas dans le dépôt). Il contient la clé de signature : sans elle, une nouvelle version ne pourra pas remplacer celle déjà installée, il faudra la désinstaller et perdre les parties en cours. Ne la partage pas.

## Les vingt-huit cahiers

| Cahier | Ce qu'on y fait | Contre un oiseau |
|---|---|---|
| **Oiseaux** | | |
| Qui chante ? | Reconnaître un oiseau à sa voix, sur de vrais enregistrements | oui |
| À qui la plume ? | Rendre une vraie plume, ou un détail vu à la loupe, à son oiseau | oui |
| Qui suis-je ? | Un oiseau se décrit en cinq indices, du plus mystérieux au plus parlant | oui |
| **Mémoire** | | |
| Le grand chêne | Compter les oiseaux qui entrent dans l'arbre et ceux qui en sortent | oui |
| Paires | Retrouver les oiseaux deux par deux, ou associer l'oiseau et son nom | oui |
| L'écho | Répéter une mélodie, avec les yeux ou seulement à l'oreille | oui |
| À table ! | Retenir ce que mange chaque oiseau, puis faire le service | oui |
| **Lettres** | | |
| Le mot le plus long | Neuf lettres, un seul mot | oui |
| Le petit bac | Une lettre, quatre à six catégories | oui |
| La ronde des lettres | Relier les lettres pour remplir une grille | |
| Dans la brume | Reconnaître un oiseau derrière les nuages et écrire son nom | oui |
| Mots mêlés | Trouver les mots ; les lettres qui restent forment une phrase | |
| **Nombres** | | |
| Le compte est bon | Atteindre la cible avec des œufs numérotés | oui |
| Semailles | L'awalé, jeu de semis africain ; le meilleur coup se montre en doré, si l'on veut | toujours |
| Le troc | Échanger, de marchand en marchand, jusqu'à obtenir ce que désire le client | |
| **Logique** | | |
| Point de croix | Broder une image d'après les nombres de chaque ligne et de chaque colonne | |
| Territoires | Un rouge-gorge par ligne, par colonne et par territoire | |
| Sur le fil | Ranger les oiseaux sur un fil pour que toutes les phrases soient vraies | |
| La migration | Un seul trajet, par toutes les cases, avec les escales dans l'ordre | |
| Les œufs du coucou | Deviner les œufs cachés et leur ordre, essai après essai | oui |
| Jour et nuit | Le reversi, avec des soleils et des lunes | toujours |
| **Patience** | | |
| Le mah-jong | Retirer les tuiles deux par deux, oiseau par oiseau | |
| Le puzzle | De 12 à 48 pièces, sur une planche d'oiseau ou un tableau | |
| Rosace | Tourner les cercles d'un tableau pour retrouver le modèle | |
| Au nid ! | Faire glisser les nids pour ramasser les poussins | |
| **Curiosité** | | |
| Le jeu de l'oie | Un dé, un chemin dans la cour de ferme, de petites épreuves | toujours |
| Leçon de choses | Dix questions pour découvrir un tableau | oui |
| Devinettes | Cinq devinettes à résoudre avec quelques lettres, indices à volonté | |

Chaque jeu se montre avant de s'expliquer : sa première page joue un tour en boucle, avec une seule phrase, puis dit comment on gagne. Le niveau le plus facile est choisi d'avance ; « Changer » ouvre le choix de l'adversaire et du niveau. Pendant la partie, un bandeau dit toujours quoi faire, en deux lignes au plus, et une main montre le premier geste la première fois. Les signes d'un jeu sont expliqués à côté du plateau. Le bouton « ? » rejoue la démonstration.

La **promenade du jour** enchaîne trois jeux, montre un tableau de saison, puis dit au revoir. Une partie quittée en route est gardée, on la reprend là où on en était. Le **carnet** présente les 72 oiseaux : leur planche, leur histoire, leur voix et leurs plumes.

Dans les réglages : sons, bruits du jardin, vibrations, sablier (désactivé par défaut), pause nature après 25 minutes, couleurs papier ou tableau noir.

### De quoi tenir longtemps

Le jeu pioche ce que l'on n'a pas encore vu avant de recommencer.

- 1 120 questions, 353 devinettes, 216 intrus, 720 indices sur 72 oiseaux
- 69 voix d'oiseaux, 80 vraies plumes de 65 espèces, 201 détails à la loupe
- 565 rondes de lettres, 46 thèmes de mots mêlés et 78 phrases cachées, 10 catégories de petit bac
- 460 territoires, 237 nids, 107 motifs à broder puis des frises sans fin, 17 formes de mah-jong
- 40 tableaux, dont on tire 76 rosaces et, avec les planches, 112 puzzles ; 73 phrases de saison et 52 vers

Les autres jeux (troc, migration, œufs du coucou, fil, compte, repas, semailles, reversi…) composent une partie nouvelle à chaque fois.

## Modifier et reconstruire

Il faut Node 22 ou plus, un JDK et le SDK Android (`build-tools 34.0.0`, `platforms/android-34`), cherché dans `$ANDROID_HOME` ou dans `../android-sdk`.

```
npm install              une seule fois
npm run jouer            jouer dans un navigateur : http://localhost:8123
./build.sh               refaire Buissonniere.apk
```

`node outils/apercu.mjs` prépare la version en ligne (feuille de style avec polices intégrées) dans `.sortie/apercu`.

Pour publier une mise à jour, augmente `versionCode` et `versionName` dans `android/AndroidManifest.xml`, puis envoie sur `main`. GitHub lance les essais, fabrique l'APK et, si tout passe et que ce numéro est nouveau, le met à disposition dans les versions (`.github/workflows/jeu.yml`). Il lui faut deux secrets : `CLE_SIGNATURE` (`base64 -w0 android/cle/buissonniere.jks`) et `CLE_MOT_DE_PASSE` (le contenu de `mot-de-passe.txt`). Sans eux, il fabrique un APK d'essai et ne publie rien.

Le plus simple à enrichir : les fichiers `src/donnees/questions-*.txt`, `devinettes.txt`, `intrus.txt` et `indices.txt`, une ligne par entrée, sur le modèle des lignes voisines. `npm run tester -- moteurs` signale les entrées mal formées.

Pour un chant : `node outils/cri.mjs merle mon-merle.mp3`, puis sa ligne dans `src/donnees/cris.js`. Une plume va dans `web/img/plumes/` (fond transparent, pointe en haut) et sa ligne dans `src/donnees/plumes.js`, un tableau dans `web/img/tableaux/` et `src/donnees/saisons.js`. Chaque ligne porte l'auteur, la licence et la page d'origine.

Pour un nouveau jeu : un fichier dans `src/jeux/` (sur le modèle de `nid.js` : `resume`, `demo`, `regle`, `jouer`, `enjeu` si l'on y joue contre un oiseau : la phrase qui dit comment on gagne, `but` si l'on y joue seul : le point à savoir que la démonstration ne montre pas), sa ligne dans `src/jeux/index.js`, sa palette dans `src/donnees/cahiers.js`, son papier (`outils/papiers.mjs`) et son paysage (`outils/decors.mjs`, puis `outils/sols.py`).

### Vérifier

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

### Où est quoi

- `src/` : le jeu, en JavaScript sans bibliothèque. `noyau/` porte ce qui est commun (pages, sons, robots, sauvegarde), `jeux/` un fichier par jeu, `donnees/` les textes et les grilles, `style/` l'habillage.
- `web/` : ce qui part dans l'application (`app.js` et `app.css` y sont fabriqués par `outils/construire.mjs`).
- `android/` : la coquille Android, une seule activité qui affiche `web/`.
- `outils/` : fabrication des papiers, des paysages et de la cour de ferme (`decors.mjs`), du grand chêne (`arbre.mjs`) et de ses oiseaux (`mesanges.mjs`), des coquilles d'œufs (`coquilles.mjs`), des oiseaux perchés sur le fil (`percher.py`), des nuages (`nuages.py`), du nid tressé (`couvee.py`), de l'oie du plateau (`oie.py`), du bord fondu des planches et de leurs sols clairs (`fondre.py`), du contour net des oiseaux (`epurer.py`), de l'icône, des grilles et des dictionnaires, et essais. `outils/sources.sh` retélécharge les listes de mots publiques.
- `PRODUCT.md` et `DESIGN.md` : les partis pris du jeu et de son dessin.

## Sources et licences

Ces mentions figurent aussi dans l'application (Réglages, Crédits et sources). Garde-les si tu diffuses le jeu.

- **Oiseaux** (`web/img/oiseaux/`, `web/img/fil/`, `web/img/oie.webp`) : planches de Magnus, Wilhelm et Ferdinand von Wright pour *Svenska fåglar*, numérisées par rawpixel, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Détourées et retouchées pour ce jeu ; ces versions sont sous la même licence. Rouge-gorge et mésange bleue : John Gould, *The Birds of Great Britain*, domaine public. Merle : George Graves, *British Ornithology*, 1821, domaine public.
- **Tableaux** (`web/img/tableaux/`) : domaine public ou CC0, reproductions de Wikimedia Commons et de musées qui les partagent ; titres, auteurs et pages d'origine dans `src/donnees/saisons.js`.
- **Cris et chants** (`web/donnees/cris/`) : enregistrements partagés sur Wikimedia Commons, raccourcis, filtrés et mis au même niveau. Auteur, licence (CC BY-SA 3.0 ou 4.0, CC BY, domaine public) et page d'origine de chacun dans `src/donnees/cris.js`. Les extraits restent sous la licence de l'original.
- **Plumes** (`web/img/plumes/`) : photos partagées sur iNaturalist et Wikimedia Commons, détourées, blancs rééquilibrés. Auteur, licence (CC0, CC BY 4.0, CC BY-SA 3.0 ou 4.0) et page d'origine de chacune dans `src/donnees/plumes.js`. Les images restent sous la licence de l'original.
- **Dictionnaire** (`web/donnees/mots.js`) : dérivé de [Lexique 3.83](http://www.lexique.org), Boris New et Christophe Pallier, CC BY-SA 4.0, complété par [an-array-of-french-words](https://www.npmjs.com/package/an-array-of-french-words), MIT. Le fichier dérivé reste sous CC BY-SA 4.0.
- **Petit bac** (`web/donnees/bac.js`) : dérivé du Wiktionnaire (CC BY-SA 4.0), de Wikidata (CC0), du fichier des prénoms de l'Insee et des communes de geo.api.gouv.fr (Licence Ouverte). Le fichier dérivé reste sous CC BY-SA 4.0.
- **Caractères** : Jost\* et Playwrite FR Moderne, SIL Open Font License 1.1 (textes dans `web/fonts/`).
- **Récitations** : poèmes du domaine public, auteur indiqué sous chaque extrait.

Le reste (code, papiers à motifs, paysages, pictogrammes, bruitages, questions, devinettes, indices, motifs à broder, grilles) a été fait pour ce jeu.
