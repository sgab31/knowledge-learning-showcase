# Métadonnées portables : règles, normalisation et diagnostics

Note technique publique — 18 décembre 2026. Fondée sur la lecture de SGA Ontology Core 1.0.0. Les interfaces entre les projets de connaissance restent prospectives.

## Objectif

Préserver la connaissance dans des formats portables et permettre des traitements explicites, reproductibles et indépendants de tout fournisseur d'IA. Une ontologie structurée ne doit pas devenir un mécanisme opaque de classement.

## Architecture observée dans la bibliothèque

```mermaid
flowchart LR
 S[Schéma YAML] --> V[Chargement et cohérence]
 R[Profils de règles] --> V
 D[Descripteur de document] --> M[Sélection des règles]
 V --> M
 M --> N[Normalisation]
 F[Métadonnées initiales] --> N
 V --> A[Diagnostics]
 N --> A
 N --> O[Métadonnées normalisées]
```

Le code sépare la sélection des règles par chemin, les types de schéma et de profil, la normalisation des métadonnées, les diagnostics de cohérence et la sérialisation YAML. Les profils permettent notamment remplacement, écriture si vide, ajout à une liste, extraction du nom de fichier et extraction d'un segment de chemin. Les valeurs inconnues peuvent être préservées ou signalées ; l'objectif est de limiter les pertes d'information.

## Pistes de validation

- Vérifier l'idempotence d'une normalisation répétée.
- Vérifier la préservation des propriétés inconnues et commentaires ; mesurer les cas où elle échoue.
- Distinguer classification indicative et autorisation d'accès.
- Comparer les résultats sur des documents synthétiques, sans transmettre de coffre privé.

L'extrait [sélection de règles de métadonnées](../examples/metadata-path-rules/) est accompagné de cinq tests ciblés exécutés avec Node.js 24. Le reste de la bibliothèque n'a pas été testé pour cette publication ; aucune intégration avec Knowledge Curator ou Knowledge Service n'est démontrée.
