---
name: reprendre
description: Point de reprise du projet ASTA en 10 lignes au plus. À lancer avec /reprendre en début de séance. Recopier sa sortie telle quelle, sans la reformuler.
context: fork
agent: Explore
background: false
---

# Reprendre le projet

Lecture seule : aucune commande qui écrit (ni add, commit, fetch, pull, push, ni modification de fichier).

## Sources, et rien d'autre

1. Les 10 dernières lignes de `docs/journal.md`
2. La section « Reprendre ici » de `README.md`
3. Le plan de tâches (section « Plan de tâches ») de `docs/conception.md`
4. `git log --oneline -5` ; `git status --short` ; `git log --oneline @{u}..HEAD` (si pas d'amont : le signaler)

## Format de sortie imposé (6 lignes)

```
Dernière tâche validée : …
En cours : …
Non vérifié : …
Prochaine tâche : …
À faire par moi : …
Commits non poussés : …
```
