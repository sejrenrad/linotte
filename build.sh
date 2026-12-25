#!/usr/bin/env bash
# Fabrique Buissonniere.apk à partir des sources. Sans Gradle : aapt2, javac, d8, zipalign, apksigner.
#   ./build.sh            (SDK Android cherché dans $ANDROID_HOME, sinon dans ../android-sdk)
set -euo pipefail
cd "$(dirname "$0")"
SDK="${ANDROID_HOME:-$PWD/../android-sdk}"; BT="$SDK/build-tools/34.0.0"; JAR="$SDK/platforms/android-34/android.jar"
[ -x "$BT/aapt2" ] && [ -f "$JAR" ] || { echo "SDK Android introuvable (build-tools 34.0.0 et android-34 attendus dans $SDK)"; exit 1; }
S=.sortie; rm -rf "$S"; mkdir -p "$S/gen" "$S/classes" "$S/dex"

echo "· Page";       [ -d node_modules/esbuild ] || npm install --cache .cache/npm --no-audit --no-fund; node outils/construire.mjs
echo "· Ressources"; "$BT/aapt2" compile --dir android/res -o "$S/res.zip"
"$BT/aapt2" link -o "$S/base.apk" -I "$JAR" --manifest android/AndroidManifest.xml -A web --java "$S/gen" -0 webp -0 woff2 --auto-add-overlay "$S/res.zip"
echo "· Java";       find android/src "$S/gen" -name '*.java' > "$S/sources.txt"
javac -nowarn -encoding UTF-8 -source 8 -target 8 -Xlint:-options -bootclasspath "$JAR" -classpath "$BT/core-lambda-stubs.jar" -d "$S/classes" @"$S/sources.txt"
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$S/dex" $(find "$S/classes" -name '*.class')
(cd "$S/dex" && zip -q -X ../base.apk classes.dex)

# Clé de signature : créée une fois, à garder (sans elle, impossible de mettre à jour le jeu déjà installé).
C=android/cle; if [ ! -f "$C/buissonniere.jks" ]; then echo "· Nouvelle clé de signature dans $C"; mkdir -p "$C"; chmod 700 "$C"
  head -c 24 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 24 > "$C/mot-de-passe.txt"; chmod 600 "$C/mot-de-passe.txt"
  keytool -genkeypair -keystore "$C/buissonniere.jks" -storetype PKCS12 -storepass:file "$C/mot-de-passe.txt" -alias buissonniere -keyalg RSA -keysize 3072 -validity 20000 -dname "CN=Buissonniere" 2>/dev/null; chmod 600 "$C/buissonniere.jks"; fi
echo "· Signature";  "$BT/zipalign" -f -p 4 "$S/base.apk" "$S/aligne.apk"
"$BT/apksigner" sign --ks "$C/buissonniere.jks" --ks-pass "file:$C/mot-de-passe.txt" --ks-key-alias buissonniere --out Buissonniere.apk "$S/aligne.apk"; rm -f Buissonniere.apk.idsig
"$BT/apksigner" verify --min-sdk-version 24 Buissonniere.apk; "$BT/zipalign" -c -p 4 Buissonniere.apk
echo "Terminé : $PWD/Buissonniere.apk ($(du -h Buissonniere.apk | cut -f1))"
