// Portfolio : grille filtrable + fiche détaillée en <dialog>. Données : js/projets-data.js
(() => {
  const projets = window.ASTA_PROJETS || [];
  const categories = window.ASTA_CATEGORIES || {};
  const grille = document.querySelector('[data-projets-grille]');
  const filtres = document.querySelectorAll('[data-filtre]');
  const compteur = document.querySelector('[data-projets-compteur]');
  const dialogue = document.querySelector('[data-projet-dialog]');
  if (!grille || !dialogue) return;

  const echapper = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const libelle = (p) => [categories[p.categories[0]], p.support].join(' · ');
  let courant = -1;

  // ── Grille ──
  grille.innerHTML = projets.map((p) => `
    <li class="reveal" data-categories="${p.categories.join(' ')}">
      <article class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgb(26_28_26/0.25)]">
        <div class="relative overflow-hidden">
          <img src="${p.image}" alt="${echapper(p.alt)}" loading="lazy" width="1200" height="800"
               class="aspect-[16/10] w-full bg-stone object-cover transition duration-700 group-hover:scale-105">
          <span class="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink">${echapper(p.ia ? libelle(p) : categories[p.categories[0]])}</span>
        </div>
        <div class="flex flex-1 flex-col items-start p-6">
          <p class="text-xs uppercase tracking-[0.2em] text-mute">${echapper([p.lieu, p.support].filter(Boolean).join(' · '))}${p.annee ? ' · ' + p.annee : ''}</p>
          <h3 class="title-md mt-2 text-2xl">${echapper(p.titre)}</h3>
          <p class="mt-3 leading-relaxed text-ink-soft">${echapper(p.resume)}</p>
          <ul ${p.missions.length ? '' : 'hidden'} class="mt-4 flex flex-wrap gap-2" aria-label="Missions réalisées">${p.missions.map((m) => `<li class="rounded-full bg-stone px-3 py-1 text-xs font-medium text-ink-soft">${echapper(m)}</li>`).join('')}</ul>
          <button type="button" class="link-arrow mt-auto pt-6 after:absolute after:inset-0" data-ouvrir="${p.id}">
            Voir le projet<span class="sr-only"> ${echapper(p.titre)}</span> <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    </li>`).join('');

  // ── Filtres ──
  const filtrer = (cle) => {
    let visibles = 0;
    grille.querySelectorAll(':scope > li').forEach((li) => {
      const ok = cle === 'tous' || li.dataset.categories.split(' ').includes(cle);
      li.hidden = !ok;
      if (ok) { visibles += 1; li.classList.add('is-visible'); }
    });
    filtres.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === cle)));
    dialogue.querySelector('[data-d-prec]').parentElement.hidden = visibles < 2;
    if (compteur) compteur.textContent = `${visibles} projet${visibles > 1 ? 's' : ''}`;
  };
  filtres.forEach((b) => b.addEventListener('click', () => filtrer(b.dataset.filtre)));
  // Lien direct vers un type : projets.html?type=residentiel
  const typeDemande = new URLSearchParams(location.search).get('type');
  const disponibles = new Set(['tous', ...projets.flatMap((p) => p.categories)]);
  filtres.forEach((b) => { b.hidden = !disponibles.has(b.dataset.filtre); });
  filtrer(disponibles.has(typeDemande) ? typeDemande : 'tous');

  // ── Fiche détaillée ──
  const remplir = (i) => {
    const p = projets[i];
    courant = i;
    dialogue.querySelector('[data-d-ia]').hidden = !p.ia;
    dialogue.querySelector('[data-d-image]').src = p.image;
    dialogue.querySelector('[data-d-image]').alt = p.alt;
    dialogue.querySelector('[data-d-categorie]').textContent = libelle(p);
    dialogue.querySelector('[data-d-titre]').textContent = p.titre;
    dialogue.querySelector('[data-d-description]').textContent = p.description;
    const lieu = dialogue.querySelector('[data-d-lieu]');
    lieu.textContent = p.lieu || '';
    lieu.closest('dl').hidden = !p.lieu && !p.annee && !p.surface;
    for (const champ of ['annee', 'surface']) {
      const valeur = dialogue.querySelector(`[data-d-${champ}]`);
      valeur.textContent = p[champ] ?? '';
      valeur.parentElement.hidden = !p[champ];
    }
    const missions = dialogue.querySelector('[data-d-missions]');
    missions.hidden = missions.previousElementSibling.hidden = !p.missions.length;
    missions.innerHTML = p.missions.map((t) => `<li class="flex gap-3"><span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-asta"></span>${echapper(t)}</li>`).join('');
    dialogue.querySelector('[data-d-points]').innerHTML = p.points.map((t) => `<li class="flex gap-3"><span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"></span>${echapper(t)}</li>`).join('');
    dialogue.scrollTop = 0;
    history.replaceState(null, '', `#${p.id}`);
  };
  const ouvrir = (id) => {
    const i = projets.findIndex((p) => p.id === id);
    if (i < 0) return;
    if (grille.children[i].hidden) filtrer('tous');
    remplir(i);
    if (!dialogue.open) dialogue.showModal();
    dialogue.querySelector('[data-d-fermer]').focus();
  };
  const voisin = (pas) => {
    const visibles = projets.map((p, i) => i).filter((i) => !grille.children[i].hidden);
    if (visibles.length < 2) return;
    const pos = visibles.indexOf(courant);
    remplir(visibles[(pos + pas + visibles.length) % visibles.length]);
  };

  grille.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ouvrir]');
    if (b) ouvrir(b.dataset.ouvrir);
  });
  dialogue.querySelector('[data-d-fermer]').addEventListener('click', () => dialogue.close());
  dialogue.querySelector('[data-d-prec]').addEventListener('click', () => voisin(-1));
  dialogue.querySelector('[data-d-suiv]').addEventListener('click', () => voisin(1));
  dialogue.addEventListener('click', (e) => { if (e.target === dialogue) dialogue.close(); }); // clic sur le fond
  dialogue.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') voisin(1);
    if (e.key === 'ArrowLeft') voisin(-1);
  });
  dialogue.addEventListener('close', () => {
    history.replaceState(null, '', location.pathname);
    grille.querySelector(`[data-ouvrir="${projets[courant]?.id}"]`)?.focus();
  });

  // Lien direct : projets.html#centre-medical-roissy
  if (location.hash) ouvrir(location.hash.slice(1));
  window.addEventListener('hashchange', () => ouvrir(location.hash.slice(1)));
})();
