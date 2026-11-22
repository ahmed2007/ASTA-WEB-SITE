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
- Hébergement : à décider (décision D1 dans `docs/conception.md` — Vercel ou GitHub Pages). Tant que D1 n'est pas tranchée : s'arrêter après l'étape 2.

## Ordre

1. Pré-requis : `/cloturer-tache` passé, `git status` propre, `npm run build` et `npm run check` OK.
   `css/output.css` est commité (l'hébergeur n'a pas besoin de lancer de build).
2. **Demander l'accord**, puis `git push -u origin <branche>`. Vérifier : `git log --oneline @{u}..HEAD` est vide.
3. Déploiement (après accord) :
   - Vercel : projet en « Other / static », sans commande de build, répertoire racine `.`.
   - GitHub Pages : branche + dossier racine.
4. **Vérification par requête** : `curl -sI <url>/` → 200 ; idem pour `/projets.html`, `/css/output.css`, `/js/main.js`.
   Ouvrir l'URL publique avec Playwright, console sans erreur.
5. Noter l'URL en ligne dans `README.md` (« Reprendre ici » → En ligne) et une ligne dans `docs/journal.md`.
