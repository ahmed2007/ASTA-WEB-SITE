// Vérification statique du site : node scripts/verifier.mjs
// - liens et ressources locales existants (href, src)
// - toutes les <img> ont un alt ; un seul <h1> par page
// - pas de CDN Tailwind, pas d'attribut on*= inline
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const pages = readdirSync('.').filter((f) => f.endsWith('.html'));
const erreurs = [];

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const err = (m) => erreurs.push(`${page} : ${m}`);

  for (const [, attr, val] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(val) || val === '') continue;
    const cible = val.split(/[?#]/)[0];
    if (cible && !existsSync(join('.', cible))) err(`${attr} introuvable → ${val}`);
  }
  for (const [, ancre] of html.matchAll(/href="#([^"]+)"/g)) {
    if (!html.includes(`id="${ancre}"`)) err(`ancre #${ancre} sans cible`);
  }
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(img)) err(`image sans alt → ${img.slice(0, 80)}`);
  }
  const h1 = (html.match(/<h1\b/g) || []).length;
  if (h1 !== 1) err(`${h1} balise(s) h1 (attendu : 1)`);
  if (html.includes('cdn.tailwindcss.com')) err('CDN Tailwind présent');
  if (/\son[a-z]+="/.test(html)) err('attribut on*= inline (utiliser un écouteur JS)');
  if (!html.includes('css/output.css')) err('css/output.css non chargé');
  if (!/<html lang="fr"/.test(html)) err('lang="fr" manquant');
}

if (!existsSync('css/output.css')) erreurs.push('css/output.css absent : lancer npm run build');

if (erreurs.length) {
  console.error(`✗ ${erreurs.length} problème(s) :\n- ` + erreurs.join('\n- '));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages vérifiées, aucun problème.`);
