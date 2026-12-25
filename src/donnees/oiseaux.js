// slug | nom courant | nom complet | genre | nom latin | taille (cm) | milieu | familiarité (1 connu … 3 rare) | texte
const T=`rougegorge|Rouge-gorge|Rouge-gorge familier|m|Erithacus rubecula|14|jardin|1|Il défend son coin de jardin même en hiver, et c’est l’un des rares oiseaux que l’on entend chanter en plein mois de décembre. La femelle chante aussi.
mesange-bleue|Mésange bleue|Mésange bleue|f|Cyanistes caeruleus|12|jardin|1|Sa calotte brille dans l’ultraviolet : une couleur que les mésanges voient, et nous pas.
charbonniere|Charbonnière|Mésange charbonnière|f|Parus major|14|jardin|2|Son « ti-tu, ti-tu » rappelle une petite pompe à vélo. On l’entend dès les premiers redoux de janvier.
merle|Merle|Merle noir|m|Turdus merula|25|jardin|1|Le mâle est noir, le bec jaune vif. La femelle, brune et mouchetée, s’appelle la merlette. Il chante du haut des toits, dès l’aube.
troglodyte|Troglodyte|Troglodyte mignon|m|Troglodytes troglodytes|10|jardin|2|Le mâle bâtit plusieurs nids en boule ; la femelle les visite et choisit le sien. Dix grammes à peine, et une voix qui traverse tout le jardin.
chardonneret|Chardonneret|Chardonneret élégant|m|Carduelis carduelis|13|champs|1|Il doit son nom au chardon, dont il extrait les graines du bout de son bec pointu.
linotte|Linotte|Linotte mélodieuse|f|Linaria cannabina|13|champs|2|C’est elle qui a donné son nom à ce jeu. Le sien vient du lin, dont elle aime les graines. Au printemps, le mâle a le front et la poitrine rouges.
verdier|Verdier|Verdier d’Europe|m|Chloris chloris|15|jardin|2|Son gros bec décortique les graines de tournesol. Au printemps, il chante en volant au ralenti, un peu comme une chauve-souris.
grive|Grive|Grive musicienne|f|Turdus philomelos|23|foret|2|Elle casse les coquilles d’escargot sur une pierre, souvent la même, qu’on appelle son enclume. Elle répète chaque motif de son chant deux ou trois fois.
moineau|Moineau|Moineau domestique|m|Passer domesticus|15|jardin|1|Il vit à côté de nous depuis les débuts de l’agriculture. Ses bains de poussière lui servent à entretenir ses plumes.
pie|Pie|Pie bavarde|f|Pica pica|45|champs|1|Se reconnaît-elle dans un miroir ? Une étude de 2008 le suggère, une autre, en 2020, n’a pas retrouvé ce résultat. Quant aux bijoux volés, c’est surtout une légende.
choucas|Choucas|Choucas des tours|m|Coloeus monedula|33|champs|3|Ce petit cousin du corbeau, à l’œil très clair, niche dans les clochers et les cheminées. Les couples restent fidèles d’une année à l’autre.
hirondelle|Hirondelle|Hirondelle rustique|f|Hirundo rustica|18|champs|1|Après un hiver en Afrique, elle revient souvent au même nid. Elle le maçonne avec des centaines de boulettes de boue.
martinet|Martinet|Martinet noir|m|Apus apus|17|jardin|2|Il mange, boit et dort en volant. Certains passent dix mois en l’air sans se poser.
pigeon|Pigeon ramier|Pigeon ramier|m|Columba palumbus|41|jardin|1|C’est le plus gros pigeon d’Europe. Dans le Sud-Ouest, on l’appelle la palombe.
etourneau|Étourneau|Étourneau sansonnet|m|Sturnus vulgaris|21|champs|2|Bon imitateur, il recopie les autres oiseaux et parfois les téléphones. Les soirs d’hiver, des milliers d’étourneaux dessinent ensemble des nuages mouvants.
rougequeue|Rougequeue|Rougequeue noir|m|Phoenicurus ochruros|14|jardin|3|Cet oiseau des rochers a adopté nos toits. Au milieu de son chant, on croit entendre un papier que l’on froisse.
bruant|Bruant jaune|Bruant jaune|m|Emberiza citrinella|16|champs|3|Ses œufs sont griffonnés de fines lignes brunes, comme si quelqu’un y avait essayé sa plume.
pinson|Pinson|Pinson des arbres|m|Fringilla coelebs|15|foret|1|Les pinsons ont des accents : d’une région à l’autre, leur phrase ne se termine pas tout à fait pareil.
bouvreuil|Bouvreuil|Bouvreuil pivoine|m|Pyrrhula pyrrhula|16|foret|2|Très discret malgré ses couleurs, il raffole des bourgeons d’arbres fruitiers. On le voit presque toujours en couple.
faisan|Faisan|Faisan de Colchide|m|Phasianus colchicus|80|champs|1|Venu d’Asie, il a été introduit en Europe il y a très longtemps. Chez le mâle, la queue compte pour près de la moitié de la longueur.
perdrix|Perdrix|Perdrix grise|f|Perdix perdix|30|champs|1|Elle pond une quinzaine d’œufs, parfois plus de vingt, à même le sol : l’une des plus grandes pontes du monde des oiseaux.
caille|Caille|Caille des blés|f|Coturnix coturnix|17|champs|2|Toute petite, elle migre pourtant jusqu’en Afrique. Dans les blés, son chant semble dire « paye tes dettes ».
alouette|Alouette|Alouette des champs|f|Alauda arvensis|18|champs|1|Elle chante en montant droit dans le ciel, sans interruption, parfois plus de dix minutes.
vanneau|Vanneau|Vanneau huppé|m|Vanellus vanellus|30|champs|3|Son nom viendrait du van, le panier à trier le grain : ses larges ailes font le même bruit quand il vole.
geai|Geai|Geai des chênes|m|Garrulus glandarius|34|foret|2|À l’automne, il cache des milliers de glands. Ceux qu’il oublie deviennent des chênes : c’est un grand planteur de forêts.
pic-vert|Pic vert|Pic vert|m|Picus viridis|32|foret|1|On le croise plus souvent dans l’herbe que sur les troncs : il y attrape les fourmis avec sa langue de dix centimètres. Son cri ressemble à un rire.
pic-epeiche|Pic épeiche|Pic épeiche|m|Dendrocopos major|23|foret|2|Dix à quinze coups de bec en moins d’une seconde : ce roulement sur une branche sèche lui sert de chant.
sittelle|Sittelle|Sittelle torchepot|f|Sitta europaea|14|foret|3|Avec sa cousine de Corse, c’est le seul oiseau de nos forêts à descendre les troncs la tête en bas. Elle rétrécit l’entrée de son nid avec de la boue.
coucou|Coucou|Coucou gris|m|Cuculus canorus|33|foret|1|La femelle pond dans le nid des autres. Le petit devient vite bien plus gros que ses parents d’adoption, qui continuent à le nourrir.
becasse|Bécasse|Bécasse des bois|f|Scolopax rusticola|34|foret|2|Ses yeux sont placés si haut et si en arrière qu’elle voit tout autour d’elle sans bouger la tête.
tetras|Grand tétras|Grand tétras|m|Tetrao urogallus|87|montagne|3|C’est le plus gros coq sauvage d’Europe. L’hiver, il se nourrit presque uniquement d’aiguilles de conifères.
roitelet|Roitelet|Roitelet huppé|m|Regulus regulus|9|foret|2|Cinq à six grammes, moins qu’une pièce d’un euro : c’est, avec son cousin à triple bandeau, le plus petit oiseau d’Europe.
grand-duc|Grand-duc|Grand-duc d’Europe|m|Bubo bubo|68|nuit|1|Le plus grand hibou d’Europe. Ses aigrettes ne sont pas des oreilles : ce sont de simples touffes de plumes.
hulotte|Hulotte|Chouette hulotte|f|Strix aluco|38|nuit|2|Le « hou-hou » des films, c’est elle. Elle peut tourner la tête de 270 degrés.
effraie|Effraie|Effraie des clochers|f|Tyto alba|34|nuit|2|Son visage en cœur guide les sons vers ses oreilles : elle peut attraper une souris dans le noir complet.
moyen-duc|Moyen-duc|Hibou moyen-duc|m|Asio otus|36|nuit|3|L’hiver, il dort en compagnie : on trouve parfois dix ou vingt hiboux dans le même arbre.
harfang|Harfang|Harfang des neiges|m|Bubo scandiacus|59|nuit|2|Il vit dans la toundra, où il fait jour tout l’été. Contrairement à la plupart des hiboux et des chouettes, il chasse donc très bien en pleine lumière.
chevechette|Chevêchette|Chevêchette d’Europe|f|Glaucidium passerinum|18|nuit|3|La plus petite chouette d’Europe n’est pas plus grande qu’un étourneau. Elle garde des provisions pour l’hiver dans des trous d’arbre.
engoulevent|Engoulevent|Engoulevent d’Europe|m|Caprimulgus europaeus|27|nuit|3|Le jour, il se confond avec une branche. La nuit, il gobe les papillons en vol, bec grand ouvert : son nom veut dire « avale-vent ».
rossignol|Rossignol|Rossignol progné|m|Luscinia luscinia|16|foret|1|C’est le cousin nordique de notre rossignol philomèle. Tous deux chantent la nuit, quand les autres se taisent.
martin-pecheur|Martin-pêcheur|Martin-pêcheur d’Europe|m|Alcedo atthis|17|eau|1|Il n’y a pas de pigment bleu dans ses plumes : c’est leur structure, très fine, qui renvoie cette couleur.
heron|Héron|Héron cendré|m|Ardea cinerea|93|eau|1|Il peut attendre un poisson de longues minutes sans bouger. En vol, il replie le cou en S, contrairement à la cigogne et à la grue.
colvert|Canard colvert|Canard colvert|m|Anas platyrhynchos|56|eau|1|C’est l’ancêtre de presque tous les canards de ferme. Au bord du groupe, il sait dormir en gardant un œil ouvert.
cygne|Cygne|Cygne tuberculé|m|Cygnus olor|150|eau|1|Une dizaine de kilos : c’est l’un des oiseaux les plus lourds capables de voler. Pour décoller, il doit courir sur l’eau.
grebe|Grèbe huppé|Grèbe huppé|m|Podiceps cristatus|49|eau|3|Au printemps, le couple danse sur l’eau en s’offrant des plantes. Les petits, eux, voyagent sur le dos de leurs parents.
poule-deau|Poule d’eau|Gallinule poule-d’eau|f|Gallinula chloropus|34|eau|2|Les jeunes de la première couvée aident leurs parents à nourrir les suivants.
butor|Butor|Butor étoilé|m|Botaurus stellaris|75|eau|3|Dans les roseaux, il pointe le bec vers le ciel et se balance avec le vent pour disparaître. Son chant très grave porte à plusieurs kilomètres.
bergeronnette|Bergeronnette|Bergeronnette grise|f|Motacilla alba|18|eau|2|Elle balance la queue sans arrêt, d’où son surnom de hochequeue. Elle suivait volontiers les bergers et leurs troupeaux.
macareux|Macareux|Macareux moine|m|Fratercula arctica|29|mer|1|Son bec n’est si coloré qu’au temps des nids : ensuite, les plaques tombent. Il peut y aligner une dizaine de petits poissons.
pingouin|Pingouin|Pingouin torda|m|Alca torda|40|mer|1|Contrairement au manchot, le pingouin vole ! Il vit dans l’Atlantique Nord, jamais au pôle Sud.
mouette|Mouette|Mouette rieuse|f|Chroicocephalus ridibundus|37|eau|1|Son capuchon brun disparaît en hiver : il n’en reste qu’une petite tache derrière l’œil.
goeland|Goéland|Goéland argenté|m|Larus argentatus|57|mer|1|Les petits tapotent la tache rouge du bec de leurs parents pour réclamer leur repas.
cormoran|Cormoran|Grand cormoran|m|Phalacrocorax carbo|85|mer|2|Ses plumes prennent l’eau, ce qui l’aide à plonger. Il doit ensuite les faire sécher, ailes grandes ouvertes.
fou|Fou de Bassan|Fou de Bassan|m|Morus bassanus|91|mer|2|Il plonge parfois de trente mètres de haut et touche l’eau à près de cent kilomètres à l’heure.
avocette|Avocette|Avocette élégante|f|Recurvirostra avosetta|44|mer|3|Elle balaie la vase de gauche à droite avec son bec retroussé, comme on fauche un pré.
huitrier|Huîtrier|Huîtrier pie|m|Haematopus ostralegus|42|mer|3|Malgré son nom, il mange surtout des coques, des moules et des vers. Son bec sert à la fois de marteau et de ciseau.
aigle|Aigle royal|Aigle royal|m|Aquila chrysaetos|85|montagne|1|Un couple occupe un territoire d’une centaine de kilomètres carrés et répare ses nids, appelés aires, année après année.
milan|Milan|Milan royal|m|Milvus milvus|66|champs|2|On le reconnaît à sa longue queue échancrée, qu’il incline sans cesse pour se diriger.
buse|Buse|Buse variable|f|Buteo buteo|52|champs|2|Elle porte bien son nom : certaines sont presque blanches, d’autres presque noires.
pelerin|Faucon pèlerin|Faucon pèlerin|m|Falco peregrinus|45|montagne|1|C’est l’animal le plus rapide du monde : plus de trois cents kilomètres à l’heure en piqué.
crecerelle|Crécerelle|Faucon crécerelle|f|Falco tinnunculus|34|champs|3|Elle fait du surplace face au vent, la tête parfaitement immobile. On dit qu’elle vole « en Saint-Esprit ».
balbuzard|Balbuzard|Balbuzard pêcheur|m|Pandion haliaetus|56|eau|3|Il ne mange presque que du poisson. L’un de ses doigts pivote vers l’arrière pour mieux tenir une prise glissante.
corbeau|Corbeau|Grand corbeau|m|Corvus corax|62|montagne|1|Il sait résoudre des casse-tête, et on l’a vu glisser sur la neige, apparemment pour le plaisir.
pygargue|Pygargue|Pygargue à queue blanche|m|Haliaeetus albicilla|82|mer|3|Avec ses deux mètres d’envergure, et souvent davantage, c’est le plus grand aigle d’Europe.
huppe|Huppe|Huppe fasciée|f|Upupa epops|27|champs|1|Elle déplie sa huppe en éventail quand elle se pose. Son chant, « oup-oup-oup », lui a donné son nom latin.
rollier|Rollier|Rollier d’Europe|m|Coracias garrulus|31|champs|3|Au printemps, il fait des tonneaux en plein vol pour séduire : c’est de là que vient son nom.
loriot|Loriot|Loriot d’Europe|m|Oriolus oriolus|24|foret|2|Le mâle est jaune vif, et pourtant presque invisible dans les feuillages. On l’entend plus qu’on ne le voit : il siffle comme une flûte.
jaseur|Jaseur|Jaseur boréal|m|Bombycilla garrulus|19|foret|3|Certains hivers, il descend du Grand Nord en grandes bandes pour manger des baies. Les gouttes rouges de ses ailes ressemblent à de la cire.
gorgebleue|Gorgebleue|Gorgebleue à miroir|f|Luscinia svecica|14|eau|3|La tache au milieu de son plastron s’appelle un miroir. Elle est blanche ou rousse selon les régions.
grue|Grue|Grue cendrée|f|Grus grus|108|eau|1|Elle voyage en V, en trompetant. On l’entend souvent avant de la voir, à plusieurs kilomètres.
oie|Oie cendrée|Oie cendrée|f|Anser anser|82|eau|1|C’est l’ancêtre de presque toutes nos oies de ferme. À la naissance, l’oison s’attache au premier être qu’il voit bouger près de lui.
cigogne|Cigogne|Cigogne blanche|f|Ciconia ciconia|103|champs|1|Elle n’a presque pas de voix : elle claque du bec. Son nid, agrandi chaque année, peut peser plusieurs centaines de kilos.`;
export const MILIEUX={jardin:'Au jardin',champs:'Dans les champs',foret:'En forêt',eau:'Au bord de l’eau',mer:'En bord de mer',montagne:'En montagne',nuit:'La nuit et au crépuscule'};
export const OISEAUX=T.split('\n').map(l=>{const [id,nom,complet,g,latin,cm,milieu,niv,texte]=l.split('|');return {id,nom,complet,g,latin,cm:+cm,milieu,niv:+niv,texte}});
export const OISEAU=Object.fromEntries(OISEAUX.map(o=>[o.id,o]));
// Les gravures dont l'oiseau regarde vers la gauche ; les autres regardent à droite, ou de face.
export const VERS_GAUCHE=new Set('rougegorge mesange-bleue linotte verdier moineau pie choucas hirondelle etourneau rougequeue bruant pinson bouvreuil faisan perdrix caille pic-vert roitelet martin-pecheur cygne poule-deau pingouin goeland fou aigle milan corbeau loriot'.split(' '));
const voyelle=n=>/^[aeiouyhâàéèêëîïôöûüœ]/i.test(n)&&!/^(huppe|héron|harfang|hulotte|hibou)/i.test(n);
export const le=o=>(voyelle(o.nom)?'l’':o.g==='f'?'la ':'le ')+o.nom.charAt(0).toLowerCase()+o.nom.slice(1);
export const du=o=>voyelle(o.nom)?'de l’'+o.nom.charAt(0).toLowerCase()+o.nom.slice(1):(o.g==='f'?'de la ':'du ')+o.nom.charAt(0).toLowerCase()+o.nom.slice(1);
