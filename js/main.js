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

// Apparition douce des blocs .reveal (et de l'ancien .fade-in) au défilement
function initApparitions() {
  const blocs = document.querySelectorAll('.reveal, .fade-in');
  if (reduitMouvement || !('IntersectionObserver' in window)) {
    blocs.forEach((el) => el.classList.add('is-visible', 'visible'));
    return;
  }
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible', 'visible');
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

// Formulaire de contact (complété en A6)
function initFormulaireContact() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
}
