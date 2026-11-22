#!/usr/bin/env node
// Hook PreToolUse : refuse tout `git commit` dont l'index contient un fichier sensible.
// Entrée : JSON de Claude Code sur stdin. Sortie : JSON permissionDecision "deny" si besoin.
import { execFileSync } from 'node:child_process';

const SENSIBLES = [
  /(^|\/)\.env$/,
  /(^|\/)\.env\.(?!example$)[^/]+$/,
  /\.(pem|key|p12|pfx)$/i,
  /(^|\/)id_(rsa|ed25519|ecdsa)$/,
  /(^|\/)credentials\.json$/i,
  /(^|\/)\.claude\/settings\.local\.json$/,
];

let brut = '';
for await (const morceau of process.stdin) brut += morceau;

const entree = JSON.parse(brut || '{}');
const commande = entree?.tool_input?.command ?? '';

// Ne rien faire si ce n'est pas un git … commit
if (!/\bgit\b[^;&|\n]*\bcommit\b/.test(commande)) process.exit(0);

const cwd = entree.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
const indexes = execFileSync('git', ['diff', '--cached', '--name-only'], { cwd, encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);

// `git commit -a` / `-am` indexe aussi les fichiers suivis modifiés
if (/\s-[a-zA-Z]*a[a-zA-Z]*\b|\s--all\b/.test(commande)) {
  indexes.push(
    ...execFileSync('git', ['diff', '--name-only'], { cwd, encoding: 'utf8' }).split('\n').filter(Boolean),
  );
}

const fautifs = [...new Set(indexes)].filter((f) => SENSIBLES.some((re) => re.test(f)));
if (fautifs.length === 0) process.exit(0);

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason:
        `Commit refusé : fichier(s) sensible(s) dans l'index : ${fautifs.join(', ')}. ` +
        'Désindexer avec `git restore --staged <fichier>` et vérifier .gitignore.',
    },
  }),
);
