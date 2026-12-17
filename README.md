# ASTA — Atelier d'Architecture et de Synthèse

Site vitrine statique (HTML + Tailwind CSS v4 + JavaScript natif).

## Démarrer

```bash
npm install
npm run dev      # recompile css/output.css à chaque modification
npm run build    # compilation minifiée de css/output.css
npm run check    # vérifie liens internes, ressources locales, alt, h1
npm run serve    # sert le site sur http://localhost:4173
npm run build:site  # build de publication → dist/ (utilisé par Vercel, voir vercel.json)
```

## Structure

```
index.html, services.html, projets.html, apropos.html, contact.html, 404.html
css/input.css      source Tailwind (thème + composants)  →  css/output.css (généré, commité)
js/main.js         menu, animations, formulaire, compteurs
js/projets-data.js données des projets (portfolio + fiche modale)
scripts/verifier.mjs  vérification statique du site
docs/conception.md    référence du projet (plan de tâches, décisions)
docs/journal.md       journal des tâches
```

Pour Claude Code : voir `CLAUDE.md`, les skills `/reprendre`, `/cloturer-tache`, `/deployer` et le hook anti-secrets dans `.claude/`.

## Reprendre ici

- **A8 portfolio, 17/12/2026** — Quatre perspectives 3D et deux perspectives IA identifiées. Maintien de Gabès et Vaudoy à confirmer après présentation à Hamdi. Trois projets en accueil. Les missions, surfaces et dates restent à confirmer.
- **Fait** : A0 → A7 (mise en place Claude Code, build Tailwind, système visuel, en-tête/pied communs, 5 pages refaites, portfolio filtrable + fiche, formulaire validé, SEO, 404) ; A12 → A16 : refonte de l'accueil (voir `docs/conception.md`, décisions du 15/12/2026).
- **A8.5** — Titres interactifs, fondateur, date, ville, LinkedIn, contact et métadonnées mis à jour. Coordonnées professionnelles confirmées par Ahmed.
- **À confirmer** — Rôle exact par projet, maintien des perspectives IA et domaine public définitif. Le formulaire prépare un courriel dans la messagerie du visiteur (A9).
- **Production** — https://asta-web-site.vercel.app via la branche main.
