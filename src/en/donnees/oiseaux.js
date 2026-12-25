// slug | nom courant | nom complet | genre | nom latin | taille (cm) | milieu | familiarité (1 connu … 3 rare) | texte
const T=`rougegorge|Robin|European robin|m|Erithacus rubecula|14|jardin|1|It defends its patch of garden even in winter, and is one of the few birds you can hear singing in the depths of December. The female sings too.
mesange-bleue|Blue tit|Eurasian blue tit|f|Cyanistes caeruleus|12|jardin|1|Its cap glows in ultraviolet: a colour that tits can see, and we can’t.
charbonniere|Great tit|Great tit|f|Parus major|14|jardin|2|Its “tea-cher, tea-cher” sounds like a little bicycle pump. It starts on the first mild days of January.
merle|Blackbird|Common blackbird|m|Turdus merula|25|jardin|1|The male is black, with a bright yellow bill. The female is brown and speckled. He sings from the rooftops from first light.
troglodyte|Wren|Eurasian wren|m|Troglodytes troglodytes|10|jardin|2|The male builds several ball-shaped nests; the female visits them and picks hers. Barely ten grams, and a voice that fills the whole garden.
chardonneret|Goldfinch|European goldfinch|m|Carduelis carduelis|13|champs|1|Its Latin name comes from the thistle: it picks out the seeds with its sharp bill.
linotte|Linnet|Common linnet|f|Linaria cannabina|13|champs|2|It gave this game its name: linotte is French for linnet. Both words come from flax, whose seeds it loves. In spring, the male has a red forehead and breast.
verdier|Greenfinch|European greenfinch|m|Chloris chloris|15|jardin|2|Its stout bill husks sunflower seeds. In spring it sings while flying in slow motion, a little like a bat.
grive|Song thrush|Song thrush|f|Turdus philomelos|23|foret|2|It smashes snail shells on a stone, often the same one, known as its anvil. It repeats each phrase of its song two or three times.
moineau|Sparrow|House sparrow|m|Passer domesticus|15|jardin|1|It has lived beside us since farming began. Its dust baths help to keep its feathers in good order.
pie|Magpie|Eurasian magpie|f|Pica pica|45|champs|1|Does it know itself in a mirror? A 2008 study suggests so; another, in 2020, could not repeat the result. As for the stolen jewels, that’s mostly legend.
choucas|Jackdaw|Western jackdaw|m|Coloeus monedula|33|champs|3|This small, pale-eyed cousin of the raven nests in steeples and chimneys. Pairs stay together from one year to the next.
hirondelle|Swallow|Barn swallow|f|Hirundo rustica|18|champs|1|After a winter in Africa, it often comes back to the same nest, built from hundreds of little pellets of mud.
martinet|Swift|Common swift|m|Apus apus|17|jardin|2|It eats, drinks and sleeps in flight. Some spend ten months in the air without landing.
pigeon|Wood pigeon|Common wood pigeon|m|Columba palumbus|41|jardin|1|This is Europe’s largest pigeon. In Scotland, it is also called the cushat.
etourneau|Starling|Common starling|m|Sturnus vulgaris|21|champs|2|A fine mimic, it copies other birds and sometimes telephones. On winter evenings, thousands of starlings draw shifting clouds together.
rougequeue|Redstart|Black redstart|m|Phoenicurus ochruros|14|jardin|3|This bird of the rocks has taken to our rooftops. Halfway through its song, it seems to be crumpling paper.
bruant|Yellowhammer|Yellowhammer|m|Emberiza citrinella|16|champs|3|Its eggs are scribbled with fine brown lines, as if someone had been trying out a pen on them.
pinson|Chaffinch|Common chaffinch|m|Fringilla coelebs|15|foret|1|Chaffinches have accents: from one region to the next, their song doesn’t end in quite the same way.
bouvreuil|Bullfinch|Eurasian bullfinch|m|Pyrrhula pyrrhula|16|foret|2|Very shy in spite of its colours, it adores the buds of fruit trees. You nearly always see it in a pair.
faisan|Pheasant|Common pheasant|m|Phasianus colchicus|80|champs|1|It came from Asia and was brought to Europe a very long time ago. In the male, the tail makes up nearly half the length.
perdrix|Partridge|Grey partridge|f|Perdix perdix|30|champs|1|It lays about fifteen eggs, sometimes over twenty, on the bare ground: one of the largest clutches of any bird.
caille|Quail|Common quail|f|Coturnix coturnix|17|champs|2|Tiny as it is, it migrates all the way to Africa. Out in the corn, its song seems to say “wet my lips”.
alouette|Skylark|Eurasian skylark|f|Alauda arvensis|18|champs|1|It sings as it climbs straight into the sky, non-stop, sometimes for over ten minutes.
vanneau|Lapwing|Northern lapwing|m|Vanellus vanellus|30|champs|3|Its other name, peewit, copies its cry. In spring, its broad wings throb as it tumbles over the fields.
geai|Jay|Eurasian jay|m|Garrulus glandarius|34|foret|2|In autumn, it hides thousands of acorns. The ones it forgets grow into oaks: it’s a great planter of forests.
pic-vert|Green woodpecker|European green woodpecker|m|Picus viridis|32|foret|1|You meet it more often on the grass than on tree trunks: it catches ants there with its ten-centimetre tongue. Its call sounds like a laugh.
pic-epeiche|Spotted woodpecker|Great spotted woodpecker|m|Dendrocopos major|23|foret|2|Ten to fifteen blows of the bill in under a second: this drum roll on a dead branch is its song.
sittelle|Nuthatch|Eurasian nuthatch|f|Sitta europaea|14|foret|3|Along with its Corsican cousin, it’s the only bird in French forests that climbs down trunks head first. It narrows its nest entrance with mud.
coucou|Cuckoo|Common cuckoo|m|Cuculus canorus|33|foret|1|The female lays in other birds’ nests. The chick soon grows far bigger than its foster parents, who go on feeding it.
becasse|Woodcock|Eurasian woodcock|f|Scolopax rusticola|34|foret|2|Its eyes are set so high and so far back that it can see all around without moving its head.
tetras|Capercaillie|Western capercaillie|m|Tetrao urogallus|87|montagne|3|This is the largest grouse in the world. In winter, it lives almost entirely on conifer needles.
roitelet|Goldcrest|Goldcrest|m|Regulus regulus|9|foret|2|Five or six grams, less than a one-pound coin: along with its cousin the firecrest, it’s the smallest bird in Europe.
grand-duc|Eagle owl|Eurasian eagle-owl|m|Bubo bubo|68|nuit|1|Europe’s largest owl. Its ear tufts aren’t ears at all: they’re just tufts of feathers.
hulotte|Tawny owl|Tawny owl|f|Strix aluco|38|nuit|2|The “hoo-hoo” you hear in films is this owl. It can turn its head 270 degrees.
effraie|Barn owl|Western barn owl|f|Tyto alba|34|nuit|2|Its heart-shaped face guides sounds to its ears: it can catch a mouse in total darkness.
moyen-duc|Long-eared owl|Long-eared owl|m|Asio otus|36|nuit|3|In winter, it sleeps in company: there are sometimes ten or twenty owls in the same tree.
harfang|Snowy owl|Snowy owl|m|Bubo scandiacus|59|nuit|2|It lives on the tundra, where summer days never end. So, unlike most owls, it hunts very well in broad daylight.
chevechette|Pygmy owl|Eurasian pygmy owl|f|Glaucidium passerinum|18|nuit|3|Europe’s smallest owl is no bigger than a starling. It stores food for the winter in tree holes.
engoulevent|Nightjar|European nightjar|m|Caprimulgus europaeus|27|nuit|3|By day, it passes for a branch. By night, it snaps up moths in flight, mouth wide open. People once believed it stole milk from goats.
rossignol|Nightingale|Thrush nightingale|m|Luscinia luscinia|16|foret|1|Europe has two near-twins, one north-eastern, one south-western. Both sing at night, when others are silent.
martin-pecheur|Kingfisher|Common kingfisher|m|Alcedo atthis|17|eau|1|There is no blue pigment in its feathers: it’s their very fine structure that sends back this colour.
heron|Heron|Grey heron|m|Ardea cinerea|93|eau|1|It can wait for a fish for minutes on end without moving. In flight, it folds its neck into an S, unlike the stork and the crane.
colvert|Mallard|Mallard|m|Anas platyrhynchos|56|eau|1|It’s the ancestor of almost all farmyard ducks. At the edge of the group, it can sleep with one eye open.
cygne|Swan|Mute swan|m|Cygnus olor|150|eau|1|About ten kilos: it’s one of the heaviest birds that can fly. To take off, it has to run across the water.
grebe|Grebe|Great crested grebe|m|Podiceps cristatus|49|eau|3|In spring, the pair dance on the water, offering each other plants. The chicks travel on their parents’ backs.
poule-deau|Moorhen|Common moorhen|f|Gallinula chloropus|34|eau|2|The young of the first brood help their parents to feed the next.
butor|Bittern|Eurasian bittern|m|Botaurus stellaris|75|eau|3|Among the reeds, it points its bill at the sky and sways with the wind to disappear. Its very deep song carries for several kilometres.
bergeronnette|Wagtail|White wagtail|f|Motacilla alba|18|eau|2|Its tail never stops bobbing, hence its name. It used to keep shepherds and their flocks company.
macareux|Puffin|Atlantic puffin|m|Fratercula arctica|29|mer|1|Its bill is only so colourful in the nesting season: afterwards, the plates fall off. It can hold ten or so small fish in a row.
pingouin|Razorbill|Razorbill|m|Alca torda|40|mer|1|It looks like a penguin, but it can fly! It lives in the North Atlantic, never at the South Pole.
mouette|Black-headed gull|Black-headed gull|f|Chroicocephalus ridibundus|37|eau|1|Its brown hood disappears in winter: all that’s left is a small spot behind the eye.
goeland|Herring gull|European herring gull|m|Larus argentatus|57|mer|1|The chicks tap the red spot on their parents’ bills to ask for a meal.
cormoran|Cormorant|Great cormorant|m|Phalacrocorax carbo|85|mer|2|Its feathers let water in, which helps it to dive. Afterwards it has to dry them, wings spread wide.
fou|Gannet|Northern gannet|m|Morus bassanus|91|mer|2|It may dive from thirty metres up, and hits the water at nearly a hundred kilometres an hour.
avocette|Avocet|Pied avocet|f|Recurvirostra avosetta|44|mer|3|It sweeps the mud from side to side with its upturned bill, like a scythe.
huitrier|Oystercatcher|Eurasian oystercatcher|m|Haematopus ostralegus|42|mer|3|In spite of its name, it eats mostly cockles, mussels and worms. Its bill is both hammer and chisel.
aigle|Golden eagle|Golden eagle|m|Aquila chrysaetos|85|montagne|1|A pair holds a territory of about a hundred square kilometres and repairs its nests, called eyries, year after year.
milan|Red kite|Red kite|m|Milvus milvus|66|champs|2|You can tell it by its long forked tail, which it tilts all the time to steer.
buse|Buzzard|Common buzzard|f|Buteo buteo|52|champs|2|No two look quite alike: some are almost white, others almost black.
pelerin|Peregrine|Peregrine falcon|m|Falco peregrinus|45|montagne|1|This is the fastest animal in the world: over three hundred kilometres an hour in a dive.
crecerelle|Kestrel|Common kestrel|f|Falco tinnunculus|34|champs|3|It hovers facing the wind, its head perfectly still. An old English name for it is the windhover.
balbuzard|Osprey|Osprey|m|Pandion haliaetus|56|eau|3|It eats almost nothing but fish. One of its toes swivels backwards to get a better grip on a slippery catch.
corbeau|Raven|Common raven|m|Corvus corax|62|montagne|1|It can solve puzzles, and has been seen sliding on snow, apparently just for fun.
pygargue|Sea eagle|White-tailed eagle|m|Haliaeetus albicilla|82|mer|3|With a wingspan of two metres, and often more, it’s the largest eagle in Europe.
huppe|Hoopoe|Eurasian hoopoe|f|Upupa epops|27|champs|1|It opens its crest like a fan when it lands. Its song, “oop-oop-oop”, gave it its name.
rollier|Roller|European roller|m|Coracias garrulus|31|champs|3|In spring, it rolls over and over in mid-air to impress a mate: that’s where its name comes from.
loriot|Golden oriole|Eurasian golden oriole|m|Oriolus oriolus|24|foret|2|The male is bright yellow, yet almost invisible among the leaves. You hear it more than you see it: it whistles like a flute.
jaseur|Waxwing|Bohemian waxwing|m|Bombycilla garrulus|19|foret|3|Some winters, it comes down from the far north in large flocks to eat berries. The red drops on its wings look like wax.
gorgebleue|Bluethroat|Bluethroat|f|Luscinia svecica|14|eau|3|There is a spot in the middle of its blue bib. It is white or rusty, depending on the region.
grue|Crane|Common crane|f|Grus grus|108|eau|1|It travels in a V, trumpeting. You often hear it before you see it, from several kilometres away.
oie|Greylag goose|Greylag goose|f|Anser anser|82|eau|1|It’s the ancestor of almost all our farmyard geese. A newly hatched gosling grows attached to the first being it sees moving nearby.
cigogne|Stork|White stork|f|Ciconia ciconia|103|champs|1|It has almost no voice: it clatters its bill. Its nest, added to every year, can weigh several hundred kilos.`;
export const MILIEUX={jardin:'In the garden',champs:'In the fields',foret:'In the forest',eau:'By the water',mer:'By the sea',montagne:'In the mountains',nuit:'At night and at dusk'};
export const OISEAUX=T.split('\n').map(l=>{const [id,nom,complet,g,latin,cm,milieu,niv,texte]=l.split('|');return {id,nom,complet,g,latin,cm:+cm,milieu,niv:+niv,texte}});
export const OISEAU=Object.fromEntries(OISEAUX.map(o=>[o.id,o]));
// Les gravures dont l'oiseau regarde vers la gauche ; les autres regardent à droite, ou de face.
export const VERS_GAUCHE=new Set('rougegorge mesange-bleue linotte verdier moineau pie choucas hirondelle etourneau rougequeue bruant pinson bouvreuil faisan perdrix caille pic-vert roitelet martin-pecheur cygne poule-deau pingouin goeland fou aigle milan corbeau loriot'.split(' '));
const bas=o=>o.nom.charAt(0).toLowerCase()+o.nom.slice(1);
export const le=o=>'the '+bas(o);
export const du=o=>'of the '+bas(o);
