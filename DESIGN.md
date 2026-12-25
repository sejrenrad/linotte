---
name: Linotte
description: School notebooks opened outdoors, with birds from antique plates.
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

Français : [docs/fr/DESIGN.md](docs/fr/DESIGN.md)

## Overview

**Creative North Star: “Playing truant”**

We have taken our school notebooks outdoors. Each game is a notebook: patterned paper, a pupil’s name label, a title in French school cursive, a bird from a 19th-century natural history plate. You open it like a real notebook, and the cover turns. Messages arrive on a sheet of blotting paper, remarks in the margin in red ink.

Day is white paper and violet ink. Night is a blackboard and chalk, not a darkened version of day.

## A game explains itself at a glance

This rule comes before all the others. Someone who has read nothing must know within three seconds what the aim is and what move to make. Every game answers in the same order:

1. **The title page shows a turn of play.** It reads like a plate and its caption: the bird, large; the title in cursive; a sentence of 84 characters at most saying what to do; a small 320 × 190 scene played on a loop by a hand, with the game’s real pieces. Attached below the scene, in the same frame, a strip says how to win against a bird (`enjeu`) or, in solo, the one point the scene doesn’t show (`but`): one or two lines of 38 characters at most, one idea per line. A single card sums up the game (“Against Pip · easy · 12 cards”); it is preset to the easiest options, and “Change” opens the choices on a separate sheet. That leaves only one real button: “Play”. When space is short (small screen, enlarged text), the page tightens up by itself (`serre`).
2. **The instruction banner says what to do now**, and first of all what for: “Clear the pile: tap two matching birds.” A pictogram, a verb in bold, two lines at most; their space is reserved, so the board doesn’t move when the sentence changes. It changes at every step and responds to every move: green with a tick when it’s right, red with a cross when it’s wrong. When it’s the bird’s turn, the banner loses its background and shows the bird’s head. Below it, one small box per step, and what they count spelled out: “Round 1 of 3”, “2 words of 4” (the boxes alone on a small screen).
3. **The hand shows the first move**, on the real board, in the very first game only: the exact object the instruction names, nothing else. When it slides, the game responds as it would in play: the letters of the wheel light up, the highlighter runs over the word, the migrating bird follows it, the bird on the wire changes places and the others shift along. It disappears as soon as the board is touched, and doesn’t come at all if you have played before.
4. **Whatever can be touched stands out in relief**: a light background and a dark edge at the bottom. Whatever can’t be touched is flat or veiled, and says why if you try: “Another nest is in the way”, “Nothing to trap here”.
5. **No sign without its explanation**: a legend in place, a label or a drawing of the rule beside the board. What is already done is unmistakably different from what is left to do.
6. **The “?” button** replays the demonstration and gives the full rules.

## Colors

Each notebook has its own palette, in `src/donnees/cahiers.js`, in two versions (day, night): `fond` for the page, `plat` for what sits on it, `trait` for the rules and outlines, `ton` for the action, `surton` for text on the action. The shared colours are at the top of `src/style/base.css`.

- **A single action colour per page**: the notebook’s own.
- **Correction red** (#C2264A): reserved for margin remarks and mistakes.
- **A single ink for letters**: all the letters you can tap are the same colour. Two colours would have people looking for a rule that doesn’t exist.
- **Neutral grey for whatever is blocked**: in Mah-jong, a tile that can’t be taken is grey, drawing included. No card background comes close to this grey.

## Typography

- **Playwrite FR Moderne**, today’s cursive, without loops: notebook titles, date, riddles, remarks. Never for an instruction or a button.
- **Jost**: everything else, 400 for reading, 500 for instructions, 600 and 700 for acting or naming. Nothing below 14 px.
- In French, non-breaking spaces before “? ! : ;” and within numbers, and verb–pronoun inversions never split: `outils/construire.mjs` takes care of it.

## Layout

A single column, 600 px at most. During a game, always in this order: title bar, scoreboard if there is an opponent, instruction banner, a board that takes up the remaining space, then tools and the main action at the bottom, under the thumb. The foot of the page is a landscape specific to each game; nothing that has to be read sits on it without a background of its own. Nothing scrolls during a game, except lists. In Dinner time!, the tablecloth covers the whole page. Designed for 360 × 640 and up, and holds together down to 320 × 600 and with text at 115%.

## Elevation & Depth

Objects have the weight of paper: a short violet shadow under notebooks, tiles and cards, a longer shadow under the blotting paper. No glass, no blur, no glow.

## Shapes

Notebooks with a square spine and rounded outer corners (4 px 11 px). Labels with a double rule. Arched vignettes, as on classroom wall charts. Round portraits for opponents.

## Components

- **Button**: solid for the page’s action, light for the alternative, underlined for anything secondary. It sinks slightly when pressed, with no other effect.
- **Legend** (`.legende`): a flat label with a thin outline, close to the board. It is read through drawings: in Sowing, a green hole, why it is green (“1 or 2 seeds”) and what it earns (“its seeds and yours”); in Cross-stitch, a number, its crosses, their reading in words (“1 2: one cross, a gap, two”), and what a grey dot means. No shadow: it isn’t a button. It disappears on small screens, where the title page and the “?” take its place.
- **Reminder** (`.rappel`): a one-line rule, below the instruction, in plain text. No frame, or people take it for a button. It follows the board and fades out as soon as it is no longer useful: in Mah-jong, when no tile is grey. In To the nest!, its sentence changes when only one nest is left: a reminder that vanished would leave a hole.
- **“Your game” card** (`.partie-g`): a head or a gauge, a line in bold, a line in small type, and “Change” underlined. It opens the “Your game” sheet: “Against whom?”, then “Which level?”. The levels are called Easy, Medium and Hard everywhere (`nom`); a sentence (`dit`) says what changes: “Four words to find.” A few words (`mot`) sum it up on the card. Each bird announces its strength; “Solo” means peace and quiet.
- **Instruction banner** (`consigne()` in `ui.js`): `dire(pictogramme, texte, ton)` and `avance(manche, résultats)`. The pictogram is an icon in a pale disc, a bird’s head or the very object being talked about. It shows the gesture: a finger, a sliding finger (sideways or downwards, depending on the direction required), a turning finger, an eye, an ear. Never a magnifying glass, a cross, a die or a speech bubble: people take them for buttons.
- **Demonstration** (`demonstration()` in `geste.js`): each game exports `demo(d)`, a short play written with `met`, `tape`, `tire`, `bouge` and `attend`. About ten seconds, a success at the end, then it starts again.
- **Hand**: a line drawing, with a sleeve in the notebook’s colour. It presses, slides, then fades away. When it slides, its whole path is already drawn in a pale tone, with an arrowhead at the end, and fills in behind it: even in a still image, you can see where it starts and where it is going. Near an edge, it tilts so as to stay whole. It rests on the bottom of the piece, not on its drawing.
- **Tool**: a light key, with an icon and its name below, in the bottom row. Always the same words, in the same order: Hint, Undo, Restart, Shuffle, Erase, Picture. “Solution” sits at the far end, opposite “Hint”. A tool that stays on carries a switch (`bascule`).
- **Scenery**: a landscape cut out of paper, in day and night versions, set at the foot of the page and of the scene (`outils/decors.mjs`). “Dinner time!” has its tablecloth. Where it would run between the cards or the keys (Pairs, Categories), it fades out during the game (`nu`). It stands upright between the board and the buttons (`paysage()` in `src/noyau/hote.js`): its ground line (`src/donnees/sols.js`, generated by `outils/sols.py`) is flush with the buttons, which sit on it. If it doesn’t have 56 px to show itself, a fringe of grass replaces it, flush with the buttons. On the title page, only a 60 px strip of it appears above the ground: each motif either fits entirely within that strip or is placed clearly higher (80 px and up). Nothing is cut in two by a card, neither a sun nor a goose’s head. The demonstration scene, on the other hand, has a plain background: scenery appears there only for “On the wire”, where the wire needs its street.
- **Blotting paper**: a sheet that comes up from the bottom, one question or choice at a time. Pink for the settings and credits; inside a notebook (rules, challenge, end of game), made of the same paper as the notebook (`feuille()`).
- **Scoreboard**: two portraits face to face, the score in figures, out of the total when there is one (“7/25”). When two or three rounds are enough, dots under the name replace the figure. The thick outline says whose turn it is; nobody has one when both play at the same time. You are the robin. What each side plays (sun, moon) is attached to its portrait.
- **Speech bubble**: the bird speaks over the title, never over the instruction or the board; the tip of the bubble touches its portrait. The bubble is the size of its text and doesn’t touch the edge of the screen.
- **Portrait**: the bird’s plate on a pastel background, with its name below. Always the same card in the recognition games (song, feather, clues). The colours vary with the position, never with the answer, and none is the page’s own colour.
- **Compared answers** (`.avis-p`): against a bird, two pills, one per player: their head, the bird they chose, a tick or a cross. Never a crossed-out name: the red and the cross are enough.
- **Cleaned plates**: the engravers’ signatures and numbers, illegible at this size, have been erased where there were any (29 plates); authors and licences remain in the app’s credits. Eight plates were cut off sharply by the edge of the original page (a trunk, a rock, a bank): `outils/fondre.py` gives them an irregular fade, as at the foot of an engraved vignette. It also fades light-coloured ground towards its edges, where a jagged white fringe remained; dark grasses and pebbles stay whole. The stork and the robin, which still had scraps of leaf or paper floating around them, have been restored; the robin’s legs are joined to its body again.
- **Bird outlines**: `outils/epurer.py` erases the pale threads that the cutting-out had left hanging in the air around the plates; on the title pages, a very thin line sets the birds off from the background.
- **Stave**: a five-line sheet on which the song is drawn from left to right, higher when the pitch is higher, with its red playhead.
- **Herbarium sheet**: cream paper, or slate for a white feather; the feather lies at an angle, held by a ribbon, captioned in cursive.
- **Mystery bird**: a silhouette with a question mark, for any bird to be guessed.
- **Magnifying glass**: brass with a wooden handle. When the answer comes, it opens out onto the whole plate and a circle shows where the detail came from.
- **Reference picture**: when there is a picture to match, it is visible from the start. In Rosette, a small canvas above the circles, “The picture to match”; in Jigsaw, the very background of the board.
- **Hidden painting**: ten lavender sheets, with no pattern, laid over the canvas in a chequerboard; each right answer makes one fall. A brass plaque below the frame says so: “Hidden painting”. The frame stays the same size from start to finish. No blurred picture: it would look as if it hadn’t loaded properly. No question mark: fingers would go straight to it.
- **Perched birds** (`outils/percher.py`): in On the wire, the plate’s branch is erased and the feet grip the wire. The wire crosses the page from edge to edge, with no post: the bird at the end doesn’t look as if it is leaning on one.
- **Jigsaw postcard**: the bird stands in front of a real landscape from the app, with two clouds in the sky (a moon and stars for night birds) and its name on a label. Every piece therefore carries a bit of scenery: none is empty. Nothing in it is cut off sharply: the tree trunks reach right to the top of the card.
- **Jigsaw reference picture**: the picture itself, washed out on cream paper, with the outlines of the pieces. Placed pieces have their full colours, a dark outline and some relief: even in the middle of a cream sky, you can see what is done and what is left. In the box, the pieces grow as fewer remain; once finished, the picture gets bigger and takes the middle of the page.
- **“Day and night” board**: a sky that runs from morning, top left, to night, bottom right. The squares are simple light veils; the moon has a pale outline so that it stays visible on the dark side.
- **Goose game board** (`outils/decors.mjs plateau`, `outils/oie.py`): a farmyard seen from above, drawn with the same stamps as the landscapes. The path winds through it from the start to the nest; the squares, geese and counters are placed on top.
- **Woven nest** (`outils/couvee.py`) and **clouds** (`outils/nuages.py`): built twig by twig and puff by puff, in layers, so that the eggs settle into the hollow and the bird hides behind.
- **Birds of the oak** (`outils/mesanges.mjs`): a tit and a bullfinch drawn for this game, perched on a twig or in flight, four frames per wingbeat. When the answer comes, the foliage opens and each bird carries its number on its back, never on its head: you count again along with the game.
- **Eggs for sums** (`outils/coquilles.mjs`): six shells speckled like real ones; an egg obtained by calculation is golden.
- **Refused dish**: in Dinner time!, the bird that didn’t order this dish keeps it in front of it, crossed out in red, with the head of whoever got it wrong and the words “Not this”. The other player therefore knows what has already been tried.
- **Swap shop basket**: a woven wicker basket with a twisted rim. The place for what the customer wants has the same dotted outline there as in the customer’s bubble.
- **Swap shop offer**: what you give, an arrow, what you get, under two shared headings. Two different goods are separated by a “+”. The whole market shares the same columns and the same drawing size: the arrows line up, and three twigs can be counted. A stallholder who is too expensive dims and says what is missing.
- **Bird to name**: in At the blackboard, it is shown large on a cream plate, below a painting that doesn’t change size.
- **List too long** (`defilant()`): a round ⌄ button at the bottom of the area, as long as there is something left below. On an ordinary phone (393 × 852), no game needs it.
- **End of game**: the sheet shows what you have achieved (the finished embroidery, the straightened painting, which you tap to see full size) and each button says where it leads: “Another game”, “Another level”, “Back to the games”.
- **Pieces, tiles, counters**: wood, ivory and green, cut paper. They always have a short shadow and settle into place without bouncing.
- **Icons**: `src/noyau/icones.js`, 1.9 px line, rounded ends.

## Do's and Don'ts

- Show before telling. One more sentence is often a drawing that is missing.
- In a demonstration, each step follows from the one before, and you can see why: in Cross-stitch, the row of 5 completes two columns, their numbers fade, their squares get their dots, and the 3 has only one place left. The signs and their colours are the same as in the game.
- In a demonstration, three things to see, no more, and only one try at a time: in The cuckoo’s eggs, the cuckoo and its hidden eggs, the nest just below in the same columns, the eggs to tap. The answer is written out in words (“1 in place”, “2 misplaced”) and fades before the second try. It starts with an empty nest: never with a result to decipher. In the game, before the first try, the table says what the two answers will mean, rather than showing one more empty row.
- The same words everywhere: “in place” and “misplaced” in the demonstration, above the dots and in the instruction. The word must make sense by itself: “elsewhere” raised the question “elsewhere where?”. A control says what it does on the board: “Show the crosses”, “Free letter”, “Hand it in”, and not “Auto crosses”, “Help” or “I’m done”.
- A price reads the same way everywhere: for clues, each line shows what it is still worth (“5 points”, then “4 points”); don’t mix a value and a loss (“−1 point”).
- Say how to get out of it, not just that it is closed, and choose the exact words: “clear the top, and the left or right side”, and not “one side”, which the tile’s top or bottom edge would prove wrong.
- Start with the most legible: the first rosettes are bright paintings with a single large subject, whose top and bottom are obvious at once; in To the nest!, green, which blends into the lawn, doesn’t appear until the fifth nest.
- A sign never changes meaning during a gesture: in Rosette, gold remains the circle you are turning and the dotted line the one that follows, before as well as during. Only one gold line at a time, with its two arrows; once in place, the circle has no line at all: it melts into the picture, which mends itself before your eyes.
- An abstract rule is shown on the board, in the right place: in Cross-stitch, the first game opens on a full row, highlighted with its number; in Sowing, a single hole is golden, the best start; the path of the seeds is drawn in hops up to the green hole where the last one lands, and “+3” says what you gain there. “Show a good move” can be turned off by anyone who wants to work it out.
- Against a bird, say how to win, before starting and without opening the rules: the strip under the demonstration (“First to 25 seeds wins.”). The bird doesn’t repeat it: in the first three games, it stays quiet at the start, so that the instruction can be read. In the walk, which starts without a title page, the bird is the one who says it. Points are counted before your eyes, one after another, and you can see where they come from: in Categories, a duplicated word shows “same word” and 1; in Hit the number, the two results are side by side.
- When a text and a drawing say the same thing, keep the drawing: in Word search, arrows → ↓ ↘ ↗ show the possible directions better than “diagonally too”.
- Few signs, always the same ones, and the drawing before the legend: in The goose game, twenty-eight squares instead of thirty-six; one in three sets a challenge, the others are pebbles with arrows where nothing happens; the bridge really does span the pond, so it can only be taken one way; at the end, a real nest with its eggs.
- A single control for a single gesture: the die is in the “Roll the dice” button, not next to it.
- Show everything when possible; otherwise, show that there is more: in Jigsaw, the box has two rows, its edge fades out and an arrow says there are more pieces further along.
- What the game imposes is shown by a continuous line: in Migration, a ridge runs along the whole closed edge, instead of three peaks placed on it. One drawing is worth one unit (a cherry, not a pair). In Mah-jong, within a game, each bird has a colour of its own, as long as there are any left.
- An instruction says only one thing at a time. In Echo, “Listen first: then it’ll be your turn”: the birds are dimmed, the one singing lights up, and your side of the scoreboard only lights up when you play.
- The first move of the game is the one in the demonstration: in In the mist, the finger goes to a cloud in both, and no button duplicates that gesture. The hand never makes you start with a mistake: in Riddles, it goes to the first letter of the answer; in Hit the number, to an egg from the solution.
- Whatever fades out in front of a button (legend, plate, veil) never intercepts the finger: `pointer-events:none`. A button covered by an invisible element is a dead button; `node outils/tester.mjs doigt 0/8` checks this with real touches, across all the games.
- In Territories, the game never places a cross of its own accord: a rule is shown by a tinted area, and the only crosses on the board are the ones you put there.
- When both sides play at the same time (Categories, Hit the number), both cards are lit. A single lit card means: it’s their turn. None: wait.
- A piece fits inside its square. In The goose game, the counter is no wider than the smallest square, and a frame in its colour follows it. In On the wire, the birds don’t hide one another; the one being moved passes above the others.
- One verb per instruction, in the imperative: “Tap”, “Slide”, “Write”, “Remember”. Never “Press on…”.
- Let a real material (paper, ink, chalk, seeds, wood) carry the mood rather than an effect.
- Keep the birds whole and recognisable: they are plates, not mascots. The hand never rests on their heads.
- Only mark as secured what really is: in Swap shop, none of the goods requested is already in the basket at the start, otherwise a green tick would encourage people to spend it, or make them afraid to.
- A success is announced with a word of success, not just a name: “There, the picture is complete!”, then the bird’s name.
- Brief movement that says where the object comes from and where it is going. Nothing blinks or demands attention.
- No confetti, no day counter, no red badge, no countdown visible by default.
