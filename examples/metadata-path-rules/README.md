# Sélection déterministe de règles de métadonnées

Extrait réel de SGA Ontology Core 1.0.0 (état consulté le 18 décembre 2026). Les deux fichiers TypeScript sous `src/` sont identiques aux sources d'origine ; les tests de cette vitrine ont été ajoutés spécifiquement. Aucun coffre Obsidian, schéma personnel, configuration réelle ou corpus n'est distribué.

## Principe

Le moteur applique des règles à des chemins de documents, indépendamment de l'interface, du système de stockage et de l'IA. Les profils peuvent être désactivés ou exclure des dossiers. Les règles peuvent viser un dossier récursivement ou uniquement ses enfants directs. Un classifieur peut aussi utiliser des fragments du nom de fichier.

Cette brique n'est pas une politique de sécurité : la normalisation des séparateurs ne canonicalise pas les chemins (notamment les segments `..`), et le filtre de dossier du classifieur fonctionne par sous-chaîne, contrairement au ciblage des règles. Ne pas l'utiliser comme contrôle d'accès. Le chargement de schéma YAML, la normalisation des valeurs et les diagnostics complets restent hors périmètre de l'extrait.

## Reproduire les tests

Depuis ce dossier, avec Node.js 24 :

```sh
node --test example.test.mjs
```

Cinq tests ciblés exécutés le 18 décembre 2026 avec Node.js 24.24.0 : cinq réussis. Aucune dépendance externe. Ces tests ne valident pas l'ensemble de la bibliothèque.

## Provenance et droits

Empreintes Git des sources originales :
- `src/path-rule-matcher.ts` : `0bf4aa7273f11613e8336e7b98fc317a5dc65e0c`
- `src/types.ts` : `7817bb9308b57fa3fbf939d1ffe7201ad8308220`

Le paquet d'origine est déclaré UNLICENSED. Publication à titre documentaire ; aucun changement de licence.
