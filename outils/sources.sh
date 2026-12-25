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
echo "Listes prêtes dans .cache/mots"
