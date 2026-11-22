---
name: cloturer-tache
description: Clôture une tâche du plan (A1, A2…) du site ASTA — build, vérification réelle dans le navigateur, ligne au journal, README, commit local. À utiliser dès qu'une tâche du plan est terminée, avant de passer à la suivante. Ne pousse jamais.
---

# Clôturer une tâche

Ne jamais pousser (`git push` interdit ici). Ne jamais commiter de secret (le hook bloque, mais vérifier quand même).

## Étapes, dans l'ordre

1. **Build** : `npm run build` — doit finir sans erreur. Vérifier que `css/output.css` est régénéré.
2. **Vérification réelle** : `npm run check` (liens internes, images locales, attributs alt, script `scripts/verifier.mjs`), puis servir le site (`npx --yes serve -l 4173 .` ou `python3 -m http.server 4173`) et ouvrir les pages touchées avec Playwright (Chromium préinstallé) : capture d'écran desktop (1280 px) et mobile (390 px), console sans erreur JavaScript.
   Comparer l'**obtenu** à l'**attendu** annoncé au début de la tâche.
3. **Journal** : ajouter une ligne à `docs/journal.md` :
   `| AAAA-MM-JJ | Ax | attendu | obtenu | bug / leçon | <hash court> |`
   Écrire explicitement ce qui **n'est pas vérifié** (ex. images Unsplash bloquées par le réseau, envoi réel du formulaire).
4. **README** : mettre à jour la section « Reprendre ici » (fait / à faire / en ligne).
5. **Plan** : cocher la tâche dans `docs/conception.md`.
6. `git status` : aucun fichier hors périmètre, aucun `.env`.
7. **Commit** : un commit par tâche, message `Ax: <résumé court>`. Puis compléter le hash dans la ligne du journal au commit suivant (ou `git commit --amend` si rien n'est poussé).
