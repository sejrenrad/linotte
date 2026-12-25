---
name: Linotte
description: Des cahiers d'école ouverts dehors, avec des oiseaux de planches anciennes.
colors:
  sol: "#F3F4FA"
  encre: "#2B2160"
  encre-pale: "#524B7C"
  papier: "#FFFFFF"
  buvard: "#F5CDD0"
  marge: "#E0607A"
  correction: "#C2264A"
  juste: "#1F6B4A"
  faux: "#B3213F"
  paille: "#F1D37A"
  tableau-noir: "#1E2B27"
  craie: "#F4F1E8"
typography:
  cursive:
    fontFamily: "Playwrite FR Moderne"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  etiquette: "4px"
  bouton: "14px"
  feuille: "12px"
  buvard: "18px"
components:
  bouton:
    minHeight: "52px"
    rounded: "{rounded.bouton}"
    padding: "6px 22px"
  outil:
    minHeight: "58px"
    rounded: "15px"
  consigne:
    minHeight: "56px"
    rounded: "16px"
    picto: "42px"
  demonstration:
    scene: "320 x 190"
    rounded: "18px"
---

# Design System: Linotte

English: [DESIGN.md](../../DESIGN.md)

## Overview

**Creative North Star: « L'école buissonnière »**

On a emporté ses cahiers dehors. Chaque jeu est un cahier : papier à motifs, étiquette d'écolier, titre en cursive de l'école française, oiseau de planche naturaliste du XIXe siècle. On l'ouvre comme un vrai cahier, la couverture tourne. Les messages arrivent sur un buvard, les remarques en marge à l'encre rouge.

Le jour est du papier blanc et de l'encre violette. La nuit est un tableau noir et de la craie, pas une version assombrie du jour.

## Un jeu se comprend en le regardant

C'est la règle qui passe avant les autres. Quelqu'un qui n'a rien lu doit savoir en trois secondes quel est le but et quel geste faire. Chaque jeu y répond dans le même ordre :

1. **La page de garde montre un tour de jeu.** Elle se lit comme une planche et sa légende : l'oiseau en grand, le titre en cursive, une phrase de 84 signes au plus qui dit quoi faire, une petite scène de 320 × 190 jouée en boucle par une main avec les vraies pièces du jeu. Collée sous la scène, dans le même cadre, une bande dit comment on gagne contre un oiseau (`enjeu`), ou, en solo, le point que la scène ne montre pas (`but`) : une ou deux lignes de 38 signes au plus, une idée par ligne. Une seule carte résume la partie (« Contre Pierrot · facile · 12 cartes ») ; elle est réglée d'avance au plus facile, et « Changer » ouvre les choix sur une feuille à part. Il ne reste donc qu'un vrai bouton : « Jouer ». Quand la place manque (petit écran, texte agrandi), la page se resserre d'elle-même (`serre`).
2. **Le bandeau de consigne dit quoi faire maintenant**, et d'abord pour quoi : « Vide la pile : touche deux oiseaux identiques. » Un pictogramme, un verbe en gras, deux lignes au plus ; leur place est réservée, si bien que le plateau ne bouge pas quand la phrase change. Il change à chaque étape et répond à chaque coup : vert et coche quand c'est juste, rouge et croix quand c'est faux. Quand c'est à l'oiseau, il se vide de son fond et montre sa tête. Dessous, une petite case par étape, et ce qu'elles comptent en toutes lettres : « Manche 1 sur 3 », « 2 mots sur 4 » (les cases seules sur un petit écran).
3. **La main montre le premier geste**, sur le vrai plateau, à la toute première partie seulement : l'objet même que nomme la consigne, rien d'autre. Quand elle glisse, le jeu lui répond comme en vrai : les lettres de la ronde s'allument, le surligneur passe sur le mot, l'oiseau de la migration la suit, celui du fil change de place et les autres se décalent. Elle disparaît dès qu'on touche le plateau, et ne vient pas si l'on a déjà joué.
4. **Ce qu'on peut toucher a du relief** : fond clair et arête sombre en bas. Ce qu'on ne peut pas toucher est à plat ou voilé, et dit pourquoi si on essaie : « Un autre nid barre le passage », « Rien à coincer ici ».
5. **Aucun signe sans son explication** : légende en place, étiquette ou dessin de la règle à côté du plateau. Ce qui est déjà fait se distingue sans hésiter de ce qui reste à faire.
6. **Le bouton « ? »** rejoue la démonstration et dit la règle complète.

## Colors

Chaque cahier possède sa palette, dans `src/donnees/cahiers.js`, en deux versions (jour, nuit) : `fond` pour la page, `plat` pour ce qui est posé dessus, `trait` pour les filets, `ton` pour l'action, `surton` pour le texte sur l'action. Les couleurs communes sont en tête de `src/style/base.css`.

- **Une seule couleur d'action par page** : celle du cahier.
- **Rouge de correction** (#C2264A) : réservé aux remarques en marge et aux erreurs.
- **Une seule encre pour les lettres** : toutes les lettres à toucher ont la même couleur. Deux couleurs feraient chercher une règle qui n'existe pas.
- **Gris neutre pour ce qui est bloqué** : au mah-jong, une tuile qu'on ne peut pas prendre est grise, dessin compris. Aucun fond de carte n'approche de ce gris.

## Typography

- **Playwrite FR Moderne**, la cursive d'aujourd'hui, sans boucles : titres de cahiers, date, devinettes, remarques. Jamais pour une consigne ou un bouton.
- **Jost** : tout le reste, 400 pour lire, 500 pour les consignes, 600 et 700 pour agir ou nommer. Rien sous 14 px.
- En français, espaces insécables avant « ? ! : ; » et dans les nombres, inversions jamais coupées : `outils/construire.mjs` s'en charge.

## Layout

Une seule colonne, 600 px au plus. En partie, toujours dans cet ordre : barre de titre, marque des points s'il y a un adversaire, bandeau de consigne, plateau qui prend la place restante, outils puis action principale en bas, sous le pouce. Le bas de la page est un paysage propre à chaque jeu ; rien à lire ne se pose dessus sans son propre fond. Rien ne défile pendant une partie, sauf les listes. À table, la nappe couvre la page entière. Conçu pour 360 × 640 et au-delà, tenu jusqu'à 320 × 600 et avec le texte à 115 %.

## Elevation & Depth

Les objets ont le poids du papier : une ombre courte et violette sous les cahiers, les tuiles et les cartes, une ombre plus longue sous le buvard. Pas de verre, pas de flou, pas de lueur.

## Shapes

Cahiers à dos carré et coins extérieurs arrondis (4 px 11 px). Étiquettes à double filet. Vignettes en arche, comme sur les planches d'école. Portraits ronds pour les adversaires.

## Components

- **Bouton** : plein pour l'action de la page, clair pour l'autre choix, souligné pour ce qui est secondaire. Il s'enfonce légèrement, sans autre effet.
- **Légende** (`.legende`) : une étiquette à plat, cernée d'un filet, près du plateau. Elle se lit en dessins : à Semailles, un trou vert, pourquoi il l'est (« 1 ou 2 graines ») et ce qu'il rapporte (« ses graines et la tienne ») ; au point de croix, un nombre, ses croix, leur lecture en toutes lettres (« 1 2 : une croix, un vide, deux »), et ce que veut dire un point gris. Pas d'ombre : ce n'est pas un bouton. Elle disparaît sur les petits écrans, où la page de garde et le « ? » la remplacent.
- **Rappel** (`.rappel`) : une règle en une ligne, sous la consigne, en texte simple. Pas de cadre, sinon on la prend pour un bouton. Il suit le plateau et s'efface dès qu'il ne sert plus : au mah-jong quand aucune tuile n'est grise. Au nid, il change de phrase quand il ne reste qu'un nid : un rappel qui disparaît laisserait un trou.
- **Carte « ta partie »** (`.partie-g`) : une tête ou une jauge, une ligne en gras, une ligne en petit, et « Changer » souligné. Elle ouvre la feuille « Ta partie » : « Contre qui ? », puis « Quel niveau ? ». Les niveaux s'appellent partout Facile, Moyen, Difficile (`nom`) ; une phrase (`dit`) dit ce qui change : « Quatre mots à trouver. » Quelques mots (`mot`) le résument sur la carte. Chaque oiseau annonce sa force ; « En solo », c'est au calme.
- **Bandeau de consigne** (`consigne()` dans `ui.js`) : `dire(pictogramme, texte, ton)` et `avance(manche, résultats)`. Le pictogramme est une icône dans un disque pâle, la tête d'un oiseau ou l'objet même dont on parle. Il montre le geste : un doigt, un doigt qui glisse (à plat ou vers le bas, selon le sens demandé), un doigt qui tourne, un œil, une oreille. Jamais de loupe, de croix, de dé ni de bulle : on les prend pour des boutons.
- **Démonstration** (`demonstration()` dans `geste.js`) : chaque jeu exporte `demo(d)`, une courte pièce écrite avec `met`, `tape`, `tire`, `bouge` et `attend`. Une dizaine de secondes, une réussite à la fin, puis elle recommence.
- **Main** : dessinée au trait, manche à la couleur du cahier. Elle appuie, glisse, puis s'efface. Quand elle glisse, tout son trajet est déjà dessiné en pâle, avec une pointe de flèche au bout, et se remplit derrière elle : même sur une image arrêtée, on voit d'où elle part et où elle va. Près d'un bord, elle se penche pour rester entière. Elle se pose au bas de la pièce, pas sur son dessin.
- **Outil** : une touche claire, icône et nom dessous, dans la rangée du bas. Toujours les mêmes mots, dans le même ordre : Indice, Annuler, Recommencer, Mélanger, Effacer, Modèle. « Solution » se tient tout au bout, à l'opposé d'« Indice ». Un outil qui reste enclenché porte un interrupteur (`bascule`).
- **Décor** : un paysage découpé dans le papier, en jour et en nuit, posé au bas de la page et de la scène (`outils/decors.mjs`). « À table ! » a sa nappe. Là où il passerait entre les cartes ou les touches (Paires, Le petit bac), il s'efface pendant la partie (`nu`). Il se tient debout entre le plateau et les boutons (`paysage()` dans `src/noyau/hote.js`) : sa ligne de sol (`src/donnees/sols.js`, fabriqué par `outils/sols.py`) est au ras des boutons, posés dessus. S'il n'a pas 56 px pour se montrer, une frange d'herbe le remplace, au ras des boutons. Sur la page de garde, il n'en paraît qu'une bande de 60 px au-dessus du sol : chaque motif y tient en entier, ou se place nettement plus haut (80 px et plus). Rien n'est coupé en deux par une carte, ni un soleil, ni une tête d'oie. La scène de démonstration, elle, a un fond uni : le décor n'y est que pour « Sur le fil », où le fil a besoin de sa rue.
- **Buvard** : feuille venue du bas, une question ou un choix à la fois. Rose pour les réglages et les crédits ; dans un cahier (règle, épreuve, fin de partie), du même papier que lui (`feuille()`).
- **Marque** : deux portraits face à face, le score en chiffres, sur le total quand il y en a un (« 7/25 »). Quand deux ou trois manches suffisent, des pastilles sous le nom remplacent le chiffre. Le contour épais dit à qui est le tour ; personne n'en porte quand les deux jouent en même temps. Toi, tu es le rouge-gorge. Ce que chacun joue (soleil, lune) s'accroche à son portrait.
- **Bulle** : l'oiseau parle par-dessus le titre, jamais sur la consigne ni sur le plateau ; sa pointe touche son portrait. Elle a la taille de son texte et ne touche pas le bord de l'écran.
- **Portrait** : la planche de l'oiseau sur un fond pastel, son nom dessous. Toujours la même carte dans les jeux de reconnaissance (chant, plume, indices). Les couleurs varient selon la place, jamais selon la réponse, et aucune n'est celle de la page.
- **Réponses comparées** (`.avis-p`) : contre un oiseau, deux pastilles, une par joueur : sa tête, l'oiseau qu'il a choisi, une coche ou une croix. Jamais de nom barré : le rouge et la croix suffisent.
- **Planches nettoyées** : les signatures et numéros des graveurs, illisibles à cette taille, sont effacés là où il y en avait (29 planches) ; auteurs et licences restent dans les crédits de l'application. Huit planches étaient coupées net par le bord de la page d'origine (un tronc, un rocher, une berge) : `outils/fondre.py` y met un fondu irrégulier, comme au bas d'une vignette gravée. Il fond aussi vers leur bord les sols clairs, qui gardaient un liseré blanc et dentelé ; les herbes et les cailloux foncés restent entiers. La cigogne et le rouge-gorge, où des bouts de feuille ou de papier flottaient encore, sont restaurés ; les pattes du rouge-gorge tiennent de nouveau à son corps.
- **Contours des oiseaux** : `outils/epurer.py` efface les filets pâles que le découpage avait laissés en l'air autour des planches ; sur les pages de garde, un trait très fin les détache du fond.
- **Portée** : une feuille à cinq lignes où le chant se dessine de gauche à droite, plus haut quand il est plus aigu, avec sa tête de lecture rouge.
- **Feuille d'herbier** : papier crème, ou ardoise pour une plume blanche ; la plume est couchée en biais, tenue par un ruban, légendée en cursive.
- **Oiseau mystère** : silhouette avec un point d'interrogation, pour tout oiseau à deviner.
- **Loupe** : laiton et manche de bois. À la réponse, elle s'ouvre sur la planche entière et un cercle montre d'où venait le détail.
- **Modèle** : quand il y a une image à retrouver, elle est visible dès le début. À la rosace, une petite toile au-dessus des cercles, « L'image à retrouver » ; au puzzle, le fond même du plateau.
- **Tableau caché** : dix feuilles lavande, sans motif, posées sur la toile en damier ; chaque bonne réponse en fait tomber une. Une plaque de laiton le dit sous le cadre : « Tableau caché ». Le cadre garde la même taille d'un bout à l'autre. Pas d'image floue : on la croirait mal chargée. Pas de point d'interrogation : le doigt irait dessus.
- **Oiseaux perchés** (`outils/percher.py`) : au jeu du fil, la branche de la planche est effacée et les pattes tiennent le fil. Il traverse la page d'un bord à l'autre, sans poteau : l'oiseau du bout ne semble pas appuyé dessus.
- **Carte postale du puzzle** : l'oiseau est posé devant un vrai paysage de l'application, deux nuages au ciel (une lune et des étoiles pour les oiseaux de nuit), son nom sur une étiquette. Chaque pièce porte donc un bout de décor : aucune n'est vide. Rien n'y est coupé net : les troncs d'arbre montent jusqu'en haut de la carte.
- **Modèle du puzzle** : l'image elle-même, délavée sur un papier crème, avec le tracé des découpes. Les pièces posées ont leurs pleines couleurs, un contour sombre et du relief : même au milieu d'un ciel crème, on voit ce qui est fait et ce qui reste. Dans la boîte, les pièces grandissent à mesure qu'il en reste moins ; finie, l'image s'agrandit et prend le milieu de la page.
- **Plateau de « Jour et nuit »** : un ciel qui va du matin, en haut à gauche, à la nuit, en bas à droite. Les cases sont de simples voiles clairs ; la lune porte un filet pâle pour rester visible du côté sombre.
- **Plateau de l'oie** (`outils/decors.mjs plateau`, `outils/oie.py`) : une cour de ferme vue de haut, dessinée au même tampon que les paysages. Le chemin y serpente du départ au nid ; les cases, les oies et les pions se posent dessus.
- **Nid tressé** (`outils/couvee.py`) et **nuages** (`outils/nuages.py`) : fabriqués brin par brin et bouffée par bouffée, en calques, pour que les œufs se posent dans le creux et que l'oiseau se cache derrière.
- **Oiseaux du chêne** (`outils/mesanges.mjs`) : une mésange et un bouvreuil dessinés pour ce jeu, perchés sur une brindille ou en vol, quatre images par battement. À la réponse, le feuillage s'ouvre et chacun porte son numéro dans le dos, jamais sur la tête : on recompte avec le jeu.
- **Œufs à calculer** (`outils/coquilles.mjs`) : six coquilles tachetées comme de vraies ; un œuf obtenu par calcul est doré.
- **Plat refusé** : à table, l'oiseau qui n'a pas commandé ce plat le garde sous les yeux, barré d'une croix rouge, avec la tête de qui s'est trompé et ces mots : « Pas ce plat ». L'autre joueur sait donc ce qui a déjà été essayé.
- **Panier du troc** : un panier d'osier tressé, à bord torsadé. La place de ce que veut le client y porte le même pointillé que dans sa bulle.
- **Offre du troc** : ce que l'on donne, une flèche, ce que l'on reçoit, sous deux titres communs. Deux denrées différentes sont séparées d'un « + ». Tout le marché partage les mêmes colonnes et la même taille de dessin : les flèches s'alignent, et trois brindilles se comptent. Un marchand trop cher s'éteint et dit ce qui manque.
- **Oiseau à nommer** : dans la leçon de choses, il est posé en grand sur une planche crème, sous un tableau qui ne change pas de taille.
- **Liste trop longue** (`defilant()`) : un bouton rond ⌄ au bas de la zone, tant qu'il reste quelque chose dessous. Sur un téléphone courant (393 × 852), aucun jeu n'en a besoin.
- **Fin de partie** : la feuille montre ce qu'on a obtenu (l'ouvrage brodé, le tableau redressé, qu'on touche pour le voir en grand) et chaque bouton dit où il mène : « Encore une partie », « Autre niveau », « Retour aux jeux ».
- **Pièces, tuiles, jetons** : bois, ivoire et vert, papier découpé. Ils portent toujours une ombre courte et se posent, sans rebondir.
- **Icônes** : `src/noyau/icones.js`, trait de 1,9 px, bouts ronds.

## Do's and Don'ts

- Montrer avant de dire. Une phrase de plus est souvent un dessin qui manque.
- Dans une démonstration, chaque étape découle de la précédente, et l'on voit pourquoi : au point de croix, la rangée de 5 termine deux colonnes, leurs nombres pâlissent, leurs cases se pointent, et le 3 n'a plus qu'une place. Les signes et leurs couleurs sont les mêmes que dans la partie.
- Dans une démonstration, trois choses à voir, pas plus, et un seul essai à la fois : aux œufs du coucou, le coucou et ses œufs cachés, le nid juste dessous dans les mêmes colonnes, les œufs à toucher. La réponse s'écrit en toutes lettres (« 1 en place », « 2 mal placés ») et s'efface avant le second essai. Elle commence nid vide : jamais par un résultat à déchiffrer. Dans la partie, avant le premier essai, la table dit ce que voudront dire les deux réponses, plutôt que de montrer une rangée vide de plus.
- Les mêmes mots partout : « en place » et « mal placé » dans la démonstration, au-dessus des pastilles et dans la consigne. Le mot doit se comprendre seul : « ailleurs » demandait « ailleurs où ? ». Une commande dit ce qu'elle fait sur le plateau : « Montrer les croix », « Lettre offerte », « Rendre ma grille », et non « Croix auto », « Aide » ou « J'ai fini ».
- Un prix se lit partout de la même façon : aux indices, chaque ligne porte ce qu'elle vaut encore (« 5 points », puis « 4 points ») ; ne pas mêler une valeur et une perte (« −1 point »).
- Dire comment on s'en sort, pas seulement que c'est fermé, et au mot près : « dégage le dessus, et la gauche ou la droite », et non « un côté », que le haut ou le bas de la tuile feraient mentir.
- Commencer par le plus lisible : les premières rosaces sont des tableaux clairs, à un seul grand sujet, dont le haut et le bas sautent aux yeux ; au nid, le vert, qui se confond avec la pelouse, ne vient qu'au cinquième nid.
- Un signe ne change jamais de sens pendant un geste : dans Rosace, le doré reste le cercle que l'on tourne, le pointillé celui qui suit, avant comme pendant. Un seul trait doré à la fois, avec ses deux flèches ; bien placé, le cercle n'a plus aucun trait : il se fond dans l'image, qui se répare sous les yeux.
- Une règle abstraite se montre sur le plateau, au bon endroit : au point de croix, la première partie s'ouvre sur une rangée pleine, surlignée avec son nombre ; à Semailles, un seul trou est doré, le meilleur départ ; le chemin des graines se dessine en bonds jusqu'au trou vert où tombe la dernière, et « +3 » dit ce que l'on y gagne. « Montrer un bon coup » s'éteint pour qui veut chercher.
- Contre un oiseau, dire comment on gagne, avant de commencer et sans ouvrir la règle : la bande sous la démonstration (« Le premier à 25 graines gagne. »). L'oiseau ne la répète pas : aux trois premières parties, il se tait au début, pour laisser lire la consigne. Dans la promenade, qui commence sans page de garde, c'est lui qui la dit. Les points se comptent sous les yeux, l'un après l'autre, et l'on voit d'où ils viennent : au petit bac, un mot en double affiche « même mot » et 1 ; au compte est bon, les deux résultats sont côte à côte.
- Quand un texte et un dessin disent la même chose, garder le dessin : aux mots mêlés, des flèches → ↓ ↘ ↗ montrent les sens possibles mieux que « en diagonale aussi ».
- Peu de signes, toujours les mêmes, et le dessin avant la légende : au jeu de l'oie, vingt-huit cases au lieu de trente-six ; une sur trois lance un défi, les autres sont des cailloux fléchés où il ne se passe rien ; le pont enjambe vraiment la mare, donc il ne se prend que dans un sens ; au bout, un vrai nid avec ses œufs.
- Une seule commande pour un seul geste : le dé est dans le bouton « Lancer le dé », pas à côté.
- Tout montrer quand c'est possible ; sinon, montrer que la suite existe : au puzzle, la boîte a deux rangées, son bord s'estompe et une flèche dit qu'il reste des pièces plus loin.
- Ce que le jeu impose se voit d'un trait continu : à la migration, une crête longe tout le bord fermé, au lieu de trois sommets posés dessus. Un dessin vaut une unité (une cerise, pas une paire). Au mah-jong, dans une même partie, chaque oiseau a sa couleur à lui, tant qu'il en reste.
- Une consigne dit une seule chose à la fois. À l'écho, « Écoute d'abord : ensuite, ce sera à toi » : les oiseaux sont éteints, celui qui chante s'allume, et ta marque ne s'éclaire que quand tu joues.
- Le premier geste de la partie est celui de la démonstration : dans la brume, le doigt se pose sur un nuage, ici comme là, et aucun bouton ne double ce geste. La main ne fait jamais commencer par une erreur : aux devinettes, elle se pose sur la première lettre de la réponse ; au compte est bon, sur un œuf de la solution.
- Ce qui s'efface devant un bouton (légende, planche, voile) ne prend jamais le doigt : `pointer-events:none`. Un bouton recouvert par un élément invisible est un bouton mort ; `node outils/tester.mjs doigt 0/8` le vérifie avec de vrais touchers, sur tous les jeux.
- À Territoires, le jeu ne pose aucune croix de lui-même : une règle se montre par une zone teintée, et les seules croix du plateau sont celles que l'on a mises.
- Quand les deux jouent en même temps (petit bac, compte est bon), les deux cartes sont allumées. Une carte seule allumée veut dire : c'est à elle. Aucune : on attend.
- Une pièce tient dans sa case. Au jeu de l'oie, le pion n'est pas plus large que la plus petite, et un cadre de sa couleur le suit. Sur le fil, les oiseaux ne se cachent pas ; celui que l'on déplace passe au-dessus des autres.
- Un verbe par consigne, à l'impératif : « Touche », « Glisse », « Écris », « Retiens ». Jamais « Appuyer sur… ».
- Faire porter l'ambiance par un matériau réel (papier, encre, craie, graines, bois) plutôt que par un effet.
- Garder les oiseaux entiers et reconnaissables : ce sont des planches, pas des mascottes. La main ne se pose jamais sur leur tête.
- Ne marquer comme acquis que ce qui l'est vraiment : au troc, aucune denrée demandée n'est déjà dans le panier au départ, sinon une coche verte pousserait à la dépenser, ou à ne plus oser.
- Une réussite se dit avec un mot de réussite, pas seulement avec un nom : « Et voilà, l'image est complète ! », puis le nom de l'oiseau.
- Mouvement bref, qui dit d'où vient l'objet et où il va. Rien ne clignote ni ne réclame l'attention.
- Pas de confettis, de compteur de jours, de pastille rouge, de compte à rebours visible par défaut.
