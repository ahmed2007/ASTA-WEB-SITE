// Prépare dist/ : uniquement les fichiers publics du site (pas docs/, .claude/, scripts/, node_modules/…)
// Utilisé par Vercel (vercel.json → outputDirectory "dist"). Lancer après `npm run build`.
import { cpSync, rmSync, mkdirSync, readdirSync, existsSync } from 'node:fs';

const SORTIE = 'dist';
rmSync(SORTIE, { recursive: true, force: true });
mkdirSync(`${SORTIE}/css`, { recursive: true });

const racine = readdirSync('.').filter((f) => /\.(html|xml|txt)$/.test(f));
racine.forEach((f) => cpSync(f, `${SORTIE}/${f}`));
cpSync('css/output.css', `${SORTIE}/css/output.css`);
['js', 'img'].forEach((d) => existsSync(d) && cpSync(d, `${SORTIE}/${d}`, { recursive: true }));

console.log(`✓ ${SORTIE}/ prêt : ${racine.join(', ')}, css/output.css, js/, img/`);
