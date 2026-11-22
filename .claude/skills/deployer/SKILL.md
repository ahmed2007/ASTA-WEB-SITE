---
name: deployer
description: Mise en ligne du site statique ASTA (push de la branche, puis déploiement). Uniquement sur demande explicite avec /deployer.
disable-model-invocation: true
---

# Déployer le site ASTA

Accord explicite d'Ahmed **avant chaque push** et avant chaque action sur l'hébergeur.

## Où tourne quoi

- Code : GitHub `ahmed2007/ASTA-WEB-SITE`.
- Site : statique (HTML + `css/output.css` + `js/main.js` + `img/`). Pas de base de données, pas d'API.
- Hébergement : Vercel, projet `asta-web-site` (relié à GitHub : chaque push crée un déploiement, `main` = production).
  `vercel.json` : `buildCommand` = `npm run build:site` (CSS + check + copie), `outputDirectory` = `dist`.

## Ordre

1. Pré-requis : `/cloturer-tache` passé, `git status` propre, `npm run build` et `npm run check` OK.
   Simuler Vercel en local : `npm ci && npm run build:site && npm run serve:dist` (seuls les fichiers publics sont dans `dist/`).
2. **Demander l'accord**, puis `git push -u origin <branche>`. Vérifier : `git log --oneline @{u}..HEAD` est vide.
3. Le push déclenche un déploiement d'aperçu (Preview). Suivre son état avec le connecteur Vercel
   (`list_deployments`, puis les logs de build si `ERROR`). Production = merge sur `main`, après accord.
4. **Vérification par requête** : `curl -sI <url>/` → 200 ; idem pour `/projets.html`, `/css/output.css`, `/js/main.js`.
   Ouvrir l'URL publique avec Playwright, console sans erreur.
5. Noter l'URL en ligne dans `README.md` (« Reprendre ici » → En ligne) et une ligne dans `docs/journal.md`.
