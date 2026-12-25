#!/usr/bin/env bash
# Essaie la coquille Android sans téléphone : le vrai code du système (Android 7, 11, 14, 15) tourne sur cette machine grâce à Robolectric.
#   ./build.sh puis outils/essai-android.sh     (télécharge ~800 Mo dans .cache/robo la première fois)
set -euo pipefail
cd "$(dirname "$0")/.."; P=$PWD; C=$P/.cache/robo; mkdir -p "$C"/{home,tmp,classes/com/android/tools}; SDK="${ANDROID_HOME:-$P/../android-sdk}"
[ -f "$C/cs.jar" ] || curl -sSfL -o "$C/cs.jar" https://github.com/coursier/coursier/releases/download/v2.1.24/coursier.jar
[ -s "$C/cp.txt" ] || java -Duser.home="$C/home" -jar "$C/cs.jar" fetch --cache "$C/cache" --classpath org.robolectric:robolectric:4.14.1 junit:junit:4.13.2 androidx.test:monitor:1.7.2 -r https://maven.google.com > "$C/cp.txt"
# Deux petites bibliothèques d'essai ne sont publiées qu'en .aar : on en extrait le .jar.
mkdir -p "$C/aar"; for a in test/monitor/1.7.2/monitor-1.7.2 test/core/1.6.1/core-1.6.1 tracing/tracing/1.1.0/tracing-1.1.0; do n=$(basename $a); [ -s "$C/aar/$n.jar" ] || { curl -sSfL -o "$C/aar/$n.aar" "https://dl.google.com/dl/android/maven2/androidx/$a.aar"; unzip -q -p "$C/aar/$n.aar" classes.jar > "$C/aar/$n.jar"; }; done
printf 'android_custom_package=fr.buissonniere.jeux\nandroid_merged_manifest=%s/android/AndroidManifest.xml\nandroid_merged_assets=%s/web\nandroid_resource_apk=%s/.sortie/base.apk\n' "$P" "$P" "$P" > "$C/classes/com/android/tools/test_config.properties"
javac -nowarn -encoding UTF-8 -cp "$P/.sortie/classes:$SDK/platforms/android-34/android.jar:$(cat "$C/cp.txt")" -d "$C/classes" android/test/CoquilleTest.java 2>&1 | grep -v '^Note\|^warning\|warnings\?$' || true
java -Duser.home="$C/home" -Djava.io.tmpdir="$C/tmp" -Drobolectric.logging=stderr -Xmx1500m -cp "$C/classes:$P/.sortie/classes:$(cat "$C/cp.txt"):$(ls "$C"/aar/*.jar | paste -sd:):$SDK/platforms/android-34/android.jar" org.junit.runner.JUnitCore CoquilleTest
