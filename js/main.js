// ASTA — comportements communs à toutes les pages (JavaScript natif, sans dépendance)

const reduitMouvement = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
  initEnTete();
  initMenuMobile();
  initApparitions();
  initCompteurs();
  initFormulaireContact();
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
});

// En-tête : transparent au-dessus du hero, opaque dès qu'on défile
function initEnTete() {
  const entete = document.querySelector('[data-header]');
  if (!entete) return;
  const maj = () => {
    const menuOuvert = entete.querySelector('[data-menu-toggle]')?.getAttribute('aria-expanded') === 'true';
    entete.classList.toggle('is-top', window.scrollY < 40 && !menuOuvert);
  };
  maj();
  window.addEventListener('scroll', maj, { passive: true });
  entete.addEventListener('menu:change', maj);
}

// Menu mobile accessible : aria-expanded, Échap, fermeture au clic sur un lien ou au passage en desktop
function initMenuMobile() {
  const bouton = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById(bouton?.getAttribute('aria-controls') || '');
  if (!bouton || !menu) return;
  const entete = bouton.closest('[data-header]');

  const basculer = (ouvrir) => {
    bouton.setAttribute('aria-expanded', String(ouvrir));
    bouton.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.hidden = !ouvrir;
    entete?.dispatchEvent(new Event('menu:change'));
  };

  bouton.addEventListener('click', () => basculer(bouton.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => basculer(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') { basculer(false); bouton.focus(); }
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) basculer(false); });
}

// Apparition douce des blocs .reveal au défilement
function initApparitions() {
  const blocs = document.querySelectorAll('.reveal');
  if (reduitMouvement || !('IntersectionObserver' in window)) {
    blocs.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      obs.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  blocs.forEach((el) => obs.observe(el));
}

// Compteurs animés : <span data-count="150" data-suffix="+">150+</span>
function initCompteurs() {
  const compteurs = document.querySelectorAll('[data-count]');
  if (!compteurs.length || reduitMouvement || !('IntersectionObserver' in window)) return;
  const animer = (el) => {
    const cible = Number(el.dataset.count);
    const suffixe = el.dataset.suffix || '';
    const debut = performance.now();
    const duree = 1600;
    const pas = (t) => {
      const p = Math.min((t - debut) / duree, 1);
      el.textContent = Math.round(cible * (1 - Math.pow(1 - p, 3))) + suffixe;
      if (p < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  };
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => { if (e.isIntersecting) { animer(e.target); obs.unobserve(e.target); } });
  }, { threshold: 0.6 });
  compteurs.forEach((el) => obs.observe(el));
}

// Formulaire de contact : validation accessible, puis envoi.
// Tant qu'aucun service d'envoi n'est choisi (docs/conception.md, D2), on ouvre la messagerie
// avec le message pré-rempli. Pour brancher un service : renseigner data-endpoint sur le <form>.
const ADRESSE_ATELIER = 'contact@asta-architecture.fr';

function initFormulaireContact() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const statut = form.querySelector('[data-form-statut]');

  const messages = {
    valueMissing: (champ) => (champ.type === 'checkbox' ? 'Merci de cocher cette case pour que nous puissions vous répondre.' : 'Ce champ est obligatoire.'),
    typeMismatch: () => 'Adresse e-mail invalide (exemple : nom@domaine.fr).',
    patternMismatch: () => 'Numéro de téléphone invalide.',
    tooShort: (champ) => `Encore quelques mots : ${champ.minLength} caractères minimum.`,
  };

  const verifier = (champ) => {
    const erreur = document.getElementById(`${champ.id}-erreur`);
    if (!erreur) return true;
    const cle = Object.keys(messages).find((k) => champ.validity[k]);
    // minlength n'est pas vérifié par le navigateur sur une valeur non saisie au clavier
    const tropCourt = !cle && champ.minLength > 0 && champ.value.trim().length > 0 && champ.value.trim().length < champ.minLength;
    const texte = cle ? messages[cle](champ) : tropCourt ? messages.tooShort(champ) : '';
    champ.setAttribute('aria-invalid', String(Boolean(texte)));
    erreur.textContent = texte;
    erreur.hidden = !texte;
    return !texte;
  };

  form.querySelectorAll('input, select, textarea').forEach((champ) => {
    champ.addEventListener('blur', () => { if (champ.value || champ.getAttribute('aria-invalid')) verifier(champ); });
    champ.addEventListener('input', () => { if (champ.getAttribute('aria-invalid') === 'true') verifier(champ); });
    champ.addEventListener('change', () => { if (champ.getAttribute('aria-invalid') === 'true') verifier(champ); });
  });

  const afficherStatut = (html) => {
    statut.innerHTML = html;
    statut.classList.remove('hidden');
    statut.focus();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const champs = [...form.querySelectorAll('[aria-describedby$="-erreur"]')];
    const invalides = champs.filter((c) => !verifier(c));
    if (invalides.length) { invalides[0].focus(); return; }

    const d = Object.fromEntries(new FormData(form));
    if (d.site) return; // robot

    const bouton = form.querySelector('[type="submit"]');
    bouton.disabled = true;
    const endpoint = form.dataset.endpoint;

    try {
      if (endpoint) {
        const rep = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        if (!rep.ok) throw new Error(`HTTP ${rep.status}`);
        afficherStatut(`<p class="font-semibold">Merci ${echapperHtml(d.prenom)}, votre message est bien parti.</p><p class="mt-2 text-ink-soft">Nous vous répondons sous 48 heures ouvrées.</p>`);
        form.reset();
      } else {
        const sujet = `Demande de projet — ${d.projet} — ${d.prenom} ${d.nom}`;
        const corps = [
          `Nom : ${d.prenom} ${d.nom}`, `E-mail : ${d.email}`, `Téléphone : ${d.telephone || '—'}`,
          `Type de projet : ${d.projet}`, `Budget : ${d.budget || 'À définir'}`, '', d.message,
        ].join('\n');
        window.location.href = `mailto:${ADRESSE_ATELIER}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
        afficherStatut(`<p class="font-semibold">Votre messagerie s'ouvre avec le message pré-rempli : il ne reste qu'à l'envoyer.</p><p class="mt-2 text-ink-soft">Rien ne s'ouvre ? Écrivez-nous directement à <a class="underline" href="mailto:${ADRESSE_ATELIER}">${ADRESSE_ATELIER}</a> ou appelez le <a class="underline" href="tel:+33123456789">01 23 45 67 89</a>.</p>`);
      }
    } catch {
      afficherStatut(`<p class="font-semibold text-red-700">L'envoi n'a pas abouti.</p><p class="mt-2 text-ink-soft">Réessayez dans un instant, ou écrivez-nous à <a class="underline" href="mailto:${ADRESSE_ATELIER}">${ADRESSE_ATELIER}</a>.</p>`);
    } finally {
      bouton.disabled = false;
    }
  });
}

function echapperHtml(t) {
  return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
