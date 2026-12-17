# SGA Expertise — de la connaissance à l'apprentissage

Note de conception publique adaptée de la documentation du plugin SGA Expertise, décembre 2026.

## Séparer connaissance et pilotage

Le catalogue, la progression et les parcours constituent un espace de pilotage. Les connaissances produites sont conservées dans le corpus documentaire, séparément. Une note existante doit être réutilisée sans être écrasée.

## Parcours documenté

Le plugin Obsidian identifie le prochain sujet à partir du catalogue et de son état d'avancement ; lorsqu'une alternative existe, il évite de reprendre immédiatement le dernier domaine travaillé. Il propose une note structurée et un suivi de session.

## Trame d'une unité d'apprentissage

1. Synthèse.
2. Utilité et contexte.
3. Méthode.
4. Exemple d'application.
5. Points de vigilance.
6. Critères de maîtrise.
7. Exercice pratique.
8. À retenir.

La génération assistée par IA est facultative. Un brouillon local déterministe est prévu ; le contenu généré reste un matériau à travailler, et non une preuve automatique d'apprentissage.

## Évaluation et limites

Le marquage d'un sujet comme travaillé renseigne la progression, mais ne prouve pas à lui seul la maîtrise. La validation des compétences exige des critères et des exercices appropriés ; l'efficacité pédagogique reste à évaluer. Le rapprochement avec Knowledge Service, Curator et MCPMN constitue une perspective et non une intégration attestée.

Source : README du plugin SGA Expertise, version publique adaptée. Aucun corpus personnel ni code privé n'est diffusé.

## Architecture cible et responsabilités

```mermaid
flowchart LR
  K[Corpus de connaissances] --> L[Provider local]
  L --> E[Cockpit Expertise]
  E --> P[Parcours et progression]
  S[Knowledge Service] -. provider envisagé .-> E
  C[Knowledge Curator] -. organisation envisagée .-> K
  M[MCPMN] -. méthodes pédagogiques .-> P
```

La documentation technique d'Expertise décrit un cockpit local et prévoit une abstraction de fournisseur pour conserver l'interface indépendante d'un backend. Le fournisseur local doit préserver l'autonomie dans Obsidian ; un fournisseur Knowledge Service est envisagé ultérieurement. L'orchestration générique, la recherche web et le stockage serveur ne sont pas des responsabilités du plugin. L'appel direct historique à un service d'IA ne constitue pas l'architecture cible.

## Exemple pédagogique fictif

Pour apprendre une méthode de sauvegarde, distinguer compréhension du principe, mise en pratique et capacité à restaurer un fichier. Une note peut contenir une explication et un exercice ; la preuve de maîtrise nécessite une restitution ou une réalisation observable, pas seulement le statut « travaillé ».

La documentation ne démontre pas encore une évaluation adaptative intégrée ni l'efficacité du dispositif auprès d'apprenants externes.

Source complémentaire : état technique SGA Expertise Cockpit, octobre 2026.
