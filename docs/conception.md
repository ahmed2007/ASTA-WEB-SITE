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
- [x] **A8.1** — Centre médical de Roissy-en-Brie, perspective autorisée, accueil et portfolio.
- [x] **A8.2** — Six projets, trois en accueil. Remplacement des huit exemples par cinq fiches réelles.
- [x] **A8.3** — Retrait des croquis de Gabès et Vaudoy. Réserver le portfolio aux photos et rendus aboutis. Exclure les brouillons et les notes manuscrites. Faire valider les visuels proposés par IA avant publication et les identifier comme perspectives d’intention.
- [x] **A8.4** — Deux perspectives IA validées pour présentation, avec mention explicite sur les cartes et dans les fiches. Décision de maintien en attente.
- [ ] **A8** — Contenus réels (D3, D4) — en cours, informations de l’atelier à compléter.
- [ ] **A9** — Envoi réel du formulaire (D2) — bloqué : choix du service + clé.
- [x] **A10** — Mise en ligne sur Vercel : https://asta-web-site.vercel.app (build `dist/`, aperçu validé puis production).

## Refonte de l'accueil — décisions du 15/12/2026 (Ahmed)

Cahier des charges complet : doc « Cahier des charges – Site vitrine Asta (refonte de l'accueil) ». Décisions :
- Bouton et appel à l'action « Prendre rendez-vous » conservés, sans le mot « offert ». « Consultation gratuite » retirée du hero.
- Vert ASTA `#1e3c26` pour l'en-tête seulement ; le reste du site garde sa palette (encre, laiton).
- En-tête blanc en permanence, logo à gauche (`img/logo.png`, issu de la version essai).
- Statistiques (150+, 10+, 95 %, 12) retirées partout : pas de chiffres réels (D3).
- Architecture & synthèse : deux boutons (Architecture, Synthèse) qui affichent leurs étapes.
- Expertises remplacées par des projets classés par type : Tertiaire, Résidentiel, Réhabilitation, Équipement public ; chaque fiche liste les missions réalisées.
- Section Valeurs (six valeurs) en bas de l'accueil ; témoignage d'exemple retiré jusqu'à un vrai témoignage.
- Menu : « Services » conservé.
- Données réelles et photos : plus tard, via l'agent RAG construit avec ChatGPT sur le dossier d'affaires (accord du fondateur requis).

- [x] **A12** — En-tête blanc et vert sur les six pages.
- [x] **A13** — Hero : retrait de « Consultation gratuite » et des statistiques ; chiffres retirés partout ; « offert » retiré.
- [x] **A14** — Boutons Architecture / Synthèse et leurs étapes.
- [x] **A15** — Projets par type (Tertiaire, Résidentiel, Réhabilitation, Équipement public) avec missions réalisées.
- [x] **A16** — Section Valeurs ; témoignage d'exemple retiré.

- [x] **A8.5** — Architecture et Synthèse dans le titre sur les deux pages. Fondateur et contact fournis par Ahmed. Création et ville selon https://annuaire-entreprises.data.gouv.fr/entreprise/atelier-asta-953799590 et formation selon https://fr.linkedin.com/in/hamdi-sghaier-7430aa33. Ne pas publier de coordonnées privées.
