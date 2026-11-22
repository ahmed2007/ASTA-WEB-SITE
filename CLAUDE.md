# Projet ASTA — règles pour Claude Code

## Contexte
Site vitrine statique de l'Atelier ASTA (architecture). La référence est `docs/conception.md`
(vision, pages, données, pile, plan de tâches). Ne pas s'en écarter sans me le dire.

## Façon de travailler
- Au début d'une séance : `/reprendre`.
- Une seule tâche en cours à la fois, dans l'ordre du plan. Avant : annoncer la tâche, les fichiers touchés et le résultat attendu du test.
- Après : diff résumé, commande de test, obtenu face à l'attendu.
- Enchaîne les tâches faisables sans moi. Arrête-toi et demande avant tout push, tout déploiement et toute suppression.
- Information manquante (clé, contenu réel, décision D1–D4) : me la demander, ne rien inventer.
- Ce qui change (API, versions, prix) : doc officielle, URL citée.

## Conventions
- HTML statique en français, une page par fichier ; en-tête et pied de page identiques sur les 5 pages (les modifier partout).
- Styles : classes Tailwind v4 + composants dans `css/input.css`. Ne jamais éditer `css/output.css` à la main : `npm run build`.
- JavaScript natif, sans dépendance, pas de `onclick` dans le HTML (écouteurs dans `js/`).
- Accessibilité : un seul `h1` par page, `alt` sur toutes les images, navigation au clavier, `prefers-reduced-motion` respecté.
- Vérifier avec `npm run build && npm run check`, puis captures Playwright desktop + mobile.

## Fin de tâche et déploiement
- Fin de tâche : skill `/cloturer-tache`. Mise en ligne : skill `/deployer`.

## Interdits
- Jamais de clé ou de secret dans le code, un commit ou la conversation (le hook `.claude/hooks/bloquer-commit-sensible.mjs` bloque les `.env`).
- Pas de dépendance ajoutée sans la justifier en une phrase.
- Pas de CDN Tailwind ; pas de contenu présenté comme réel s'il est inventé (marquer « exemple » dans `docs/conception.md`, D3).

## Commits
Un commit par tâche, message au format `A4: Accueil refait`.
