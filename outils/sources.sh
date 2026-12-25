#!/usr/bin/env bash
# Retélécharge dans .cache/mots (~35 Mo) les listes publiques dont se servent mots.py et bac.py. Utile seulement pour refaire les dictionnaires :
#   outils/sources.sh && python3 outils/mots.py && python3 outils/bac.py
# Les catégories du Wiktionnaire (wikt.json) et les villes du monde de Wikidata (villes.json) sont déjà dans outils/donnees.
set -euo pipefail
cd "$(dirname "$0")/.."; mkdir -p .cache/mots/x .cache/mots/p; cd .cache/mots
curl -sSfL -o lexique.zip http://www.lexique.org/databases/Lexique383/Lexique383.zip; unzip -o -q -j lexique.zip '*Lexique383.tsv'
curl -sSfL -o fr.tgz https://registry.npmjs.org/an-array-of-french-words/-/an-array-of-french-words-2.0.0.tgz; tar xzf fr.tgz -C x
curl -sSfL -o prenoms.zip https://www.insee.fr/fr/statistiques/fichier/7633685/nat2022_csv.zip; unzip -o -q prenoms.zip -d p
curl -sSfL -o communes.json 'https://geo.api.gouv.fr/communes?fields=nom,population&format=json&geometry=centre'
# Pour l'anglais : python3 outils/mots-en.py (dictionnaire et petit bac), après python3 outils/wordnet.py
mkdir -p en en-scowl en-wordnet
curl -sSfL -o en-scowl/w.tgz https://registry.npmjs.org/wordlist-english/-/wordlist-english-1.2.1.tgz; tar xzf en-scowl/w.tgz -C en-scowl
curl -sSfL -o en-wordnet/w.tgz https://registry.npmjs.org/wordnet-db/-/wordnet-db-3.1.14.tgz; tar xzf en-wordnet/w.tgz -C en-wordnet
curl -sSfL -o en/cities.zip https://download.geonames.org/export/dump/cities15000.zip; unzip -o -q en/cities.zip -d en
curl -sSfL -o en/noms.csv https://raw.githubusercontent.com/hadley/data-baby-names/master/baby-names.csv
echo "Listes prêtes dans .cache/mots"
