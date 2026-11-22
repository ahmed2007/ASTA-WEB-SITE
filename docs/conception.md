# ASTA — Site vitrine — Conception

## Vision

Site vitrine de l'**Atelier ASTA — Architecture et Synthèse** : présenter l'atelier, ses services, ses réalisations,
et transformer la visite en **demande de contact** (consultation gratuite). Public : particuliers (maison, rénovation,
extension), entreprises (bureaux, commerces), collectivités.

Ton : sobre, élégant, « atelier d'architecture » — beaucoup de blanc, de belles images, une typographie soignée.

## Pages

| Page | Fichier | Objectif |
|---|---|---|
| Accueil | `index.html` | Comprendre l'atelier en 10 s, voir 3 réalisations, contacter |
| Services | `services.html` | Détail des 6 services et du processus en 6 étapes |
| Projets | `projets.html` | Portfolio filtrable par catégorie + fiche détaillée (fenêtre modale) |
| À propos | `apropos.html` | Histoire, équipe, valeurs, chiffres |
| Contact | `contact.html` | Formulaire, coordonnées, carte, FAQ |
| 404 | `404.html` | Page introuvable, retour à l'accueil |

## Modèle de données (côté front, sans base)

- **Projet** (dans `js/projets-data.js`) : `id`, `titre`, `categorie` (`residentiel` · `commercial` · `renovation` · `public`),
  `annee`, `lieu`, `surface`, `image`, `resume`, `description`, `points` (liste).
- **Demande de contact** (formulaire) : `prenom`, `nom`, `email`, `telephone?`, `type_projet`, `budget?`, `message`, `consentement`.

## Pile technique

- HTML statique, une page par fichier.
- **Tailwind CSS v4** compilé par la CLI : `css/input.css` → `css/output.css` (commité, pour un hébergement sans build).
  Pas de CDN Tailwind (le CDN « play » n'est pas fait pour la production).
- Font Awesome 6 (CDN cdnjs) pour les icônes ; Google Fonts (DM Serif Display + Manrope).
- JavaScript natif sans dépendance : `js/main.js` (menu, animations, formulaire, FAQ) et `js/projets-data.js` + logique portfolio.
- Vérification : `scripts/verifier.mjs` (liens internes, ressources locales, `alt`, un seul `h1`) + Playwright pour les captures.

## Identité visuelle

- Couleurs : encre `#1a1c1a`, pierre `#f5f3ee`, accent laiton `#8c6a43` (contraste ≥ 4,5:1 sur blanc).
- Logo `img/logo.jpeg` (fond gris clair) : affiché avec `mix-blend-multiply` pour se fondre dans le fond.
- Titres : DM Serif Display ; texte : Manrope.
- Animations discrètes, désactivées si `prefers-reduced-motion`.

## Décisions en attente (à trancher par Ahmed)

- **D1 — Hébergement** : ✅ Vercel (projet `asta-web-site` relié au dépôt, déploiement à chaque push). Build : `npm run build:site` → `dist/` (`vercel.json`).
- **D2 — Envoi du formulaire** : service tiers (Formspree, Web3Forms…) ou fonction serverless ? En attendant, le formulaire
  valide les champs puis ouvre la messagerie (`mailto:`) avec le message pré-rempli.
- **D3 — Contenus réels** : adresse, téléphone, e-mail, équipe (noms, photos), projets réels, chiffres réels.
  Les contenus actuels sont **des exemples** et doivent être remplacés avant la mise en ligne.
- **D4 — Liens réseaux sociaux** : URL réelles Facebook / Instagram / LinkedIn.

## Plan de tâches

- [x] **A0** — Mise en place jour 1 : CLAUDE.md, docs, `.gitignore`, hook anti-secrets (testé en session), 3 skills.
- [x] **A1** — Build Tailwind v4 propre (`npm run build`), suppression du CDN et des fichiers CSS morts, script `npm run check`.
- [x] **A2** — Système visuel : couleurs, typographies, composants (boutons, cartes, titres de section, champs).
- [x] **A3** — En-tête et pied de page communs aux 5 pages : menu mobile accessible, page active, lien d'évitement, logo corrigé.
- [x] **A4** — Accueil refait : hero, chiffres, services, réalisations, processus, témoignage, appel à l'action.
- [x] **A5** — Projets : filtres et fiche modale fonctionnels (bugs : fonctions absentes), données dans `js/projets-data.js`, accessibilité clavier.
- [x] **A6** — Services, À propos, Contact refaits ; FAQ en `<details>` ; formulaire validé avec retour visible (plus d'`alert`).
- [x] **A7** — SEO et qualité : métadonnées Open Graph, favicon, `sitemap.xml`, `robots.txt`, `404.html`, chiffres cohérents, `loading="lazy"`.
- [ ] **A8** — Contenus réels (D3, D4) — bloqué : informations d'Ahmed.
- [ ] **A9** — Envoi réel du formulaire (D2) — bloqué : choix du service + clé.
- [ ] **A10** — Mise en ligne (`/deployer`) : configuration Vercel faite (`dist/`), reste à valider l'aperçu puis passer en production (accord).
