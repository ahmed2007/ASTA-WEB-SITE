# ASTA — Atelier d'Architecture et de Synthèse

Site vitrine statique (HTML + Tailwind CSS v4 + JavaScript natif).

## Démarrer

```bash
npm install
npm run dev      # recompile css/output.css à chaque modification
npm run build    # compilation minifiée de css/output.css
npm run check    # vérifie liens internes, ressources locales, alt, h1
npm run serve    # sert le site sur http://localhost:4173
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

- **Fait** : A0 (mise en place Claude Code).
- **À faire** : A1 → A7 (refonte du site), puis A8–A10 bloquées par des décisions (voir `docs/conception.md`).
- **En ligne** : pas encore (décision D1).
