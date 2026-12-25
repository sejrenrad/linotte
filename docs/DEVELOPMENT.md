# Build it

**English** · [Français](fr/DEVELOPMENT.md) · [Back to the README](../README.md)

You need Node 22 or later, a JDK and the Android SDK (`build-tools 34.0.0`, `platforms/android-34`) in `$ANDROID_HOME` or `../android-sdk`.

```
npm install              once
npm run jouer            play in a browser: http://localhost:8123
./build.sh               build Linotte.apk
```

The first `./build.sh` creates a signing key in `android/cle/`, outside the repository. Keep it and never share it: without it, a new version cannot replace an installed one.

To release an update, raise `versionCode` and `versionName` in `android/AndroidManifest.xml` and push to `main`. GitHub Actions ([`build.yml`](../.github/workflows/build.yml)) runs the tests in both languages, builds the APK and, if everything passes and the version is new, publishes it under Releases, then updates the website. It needs two secrets: `SIGNING_KEY` (`base64 -w0 android/cle/buissonniere.jks`) and `SIGNING_KEY_PASSWORD` (the content of `mot-de-passe.txt`). Without them it only builds a test APK.

## Two languages

The code, its comments and its names are in French. The build produces `web/app.js` (French) and `web/app.en.js` (English) from the same sources:

- `src/en/donnees/`: questions, riddles, birds and grids written for English. Each file replaces the one with the same name in `src/donnees/`.
- `src/en/textes/`: the texts of each script, “French” → “English”. `node outils/langue.mjs` lists what is missing or no longer used, and the build stops if a text is missing.
- In a browser, `?langue=en` or `?langue=fr` picks the language.

## Test it

The tests play real games in a remote-controlled Chromium:

```
node outils/serveur.mjs 8123 &
chromium --headless=new --remote-debugging-port=9333 --autoplay-policy=no-user-gesture-required \
  --disable-background-timer-throttling --disable-renderer-backgrounding --user-data-dir=/tmp/test about:blank &
npm run tester -- moteurs        contents, dictionaries, grids, robots (no browser needed)
npm run tester -- parties 0/3    whole games, at every level, against every bird
npm run tester -- ecrans 0/1     layout (TAILLE=360x640 for another screen)
npm run tester -- reprise 0/1    leave and resume          singe 0/1: random taps
npm run tester -- divers 3/4     walk, Back button, local files, Android bridge          sons: sound levels
npm run tester -- doigt 0/8      real touches on every button of every game
```

Put `LANGUE=en` in front to test the English version; it also reports any French word left on screen.

`node outils/captures.mjs` takes the screenshots shown in the README and on the website. GitHub Actions takes them again at every push to `main`, so they always match the game.

## What is where

- `src/`: the game, in JavaScript without any library. `noyau/` holds what is shared, `jeux/` one file per game, `donnees/` texts and grids, `style/` the looks, `en/` the English version.
- `web/`: what goes into the app. `android/`: the Android shell, one activity that shows `web/`.
- `outils/`: the makers of papers, landscapes, grids and dictionaries, and the tests.
- `site/`: the presentation page, published with the browser version.
- [`PRODUCT.md`](../PRODUCT.md) and [`DESIGN.md`](../DESIGN.md): the choices behind the game and its looks.
