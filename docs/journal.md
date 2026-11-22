# Journal du projet ASTA

Une ligne par tâche. C'est la mémoire entre deux conversations.

| Date | Tâche | Attendu | Obtenu | Bug / leçon | Commit |
|---|---|---|---|---|---|
| 2026-11-22 | A0 | Hook refuse un commit contenant un `.env` ; docs, CLAUDE.md, 3 skills en place | `git commit --dry-run` avec `test-hook/.env.essai` indexé → refusé par le hook PreToolUse avec la raison ; fichier désindexé et supprimé, `git status` propre | Le hook ne fait qu'un `git diff --cached` : il couvre aussi `git commit -a`. Skills `/reprendre` et `/deployer` non encore lancées (vérifiées à la lecture seulement) | (ce commit) |
| 2026-11-22 | A1 | `npm run build` génère `css/output.css` ; plus de CDN Tailwind ; `npm run check` détecte les défauts | Build OK (52 ms) ; CDN retiré des 5 pages ; `output.css` racine et `css/style.css` (`@import 'tailwindcss'` impossible côté navigateur) supprimés ; check : 3 défauts réels restants (onclick inline ×2, logo sans alt) → A3/A5/A6 ; capture accueil identique, console sans erreur | Non vérifié : images Unsplash, Font Awesome et Google Fonts (hôtes bloqués par le réseau du conteneur) | A1 |
| 2026-11-22 | A2 | Tokens + composants réutilisables, build OK | `css/input.css` : couleurs encre/pierre/laiton (contrastes calculés ≥ 4,5:1 pour le texte), polices DM Serif Display + Manrope, composants btn/eyebrow/card/field/chip/faq/reveal, `prefers-reduced-motion` ; build OK | Leçon : Tailwind v4 refuse `@apply` d'une classe de composant (`btn`) → sélecteurs groupés. Anciennes classes gardées temporairement pour ne pas casser les pages | A2 |
