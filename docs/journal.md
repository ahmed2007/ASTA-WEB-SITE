# Journal du projet ASTA

Une ligne par tâche. C'est la mémoire entre deux conversations.

| Date | Tâche | Attendu | Obtenu | Bug / leçon | Commit |
|---|---|---|---|---|---|
| 2026-11-22 | A0 | Hook refuse un commit contenant un `.env` ; docs, CLAUDE.md, 3 skills en place | `git commit --dry-run` avec `test-hook/.env.essai` indexé → refusé par le hook PreToolUse avec la raison ; fichier désindexé et supprimé, `git status` propre | Le hook ne fait qu'un `git diff --cached` : il couvre aussi `git commit -a`. Skills `/reprendre` et `/deployer` non encore lancées (vérifiées à la lecture seulement) | (ce commit) |
