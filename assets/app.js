/* ============================================================
   COCQ MAKELAARS — gedeelde interacties (alle pagina's)
   ============================================================ */
(function () {
  'use strict';

  /* Nav scroll-state */
  const nav = document.getElementById('nav');
  if (nav && !nav.classList.contains('nav--solid')) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* Mobiel menu */
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('drawer');
  window.closeDrawer = function () {
    if (!drawer) return;
    drawer.classList.remove('open');
    hamburger && hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('click', (e) => {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && !hamburger.contains(e.target)) window.closeDrawer();
    });
  }

  /* Active nav via scroll (alleen op pagina's met section[id], bv. home) */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links .nav__link[href^="#"]');
  if (sections.length && navLinks.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(s => obs.observe(s));
  }

  /* Proces-tabs */
  document.querySelectorAll('.proc-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.proc-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      document.querySelectorAll('.proc-steps').forEach(s => s.classList.toggle('hidden', s.id !== `ptab-${target}`));
    });
  });

  /* FAQ accordion */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-question').forEach(o => {
        if (o !== btn) { o.setAttribute('aria-expanded', 'false'); o.nextElementSibling.classList.remove('open'); }
      });
      btn.setAttribute('aria-expanded', !expanded);
      btn.nextElementSibling.classList.toggle('open', !expanded);
    });
  });

  /* Formulieren — demo submit */
  document.querySelectorAll('form[data-demo]').forEach(form => {
    const success = form.querySelector('.form-success');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const orig = btn ? btn.innerHTML : '';
      if (btn) { btn.innerHTML = 'Een moment...'; btn.disabled = true; }
      setTimeout(() => {
        form.querySelectorAll('input, select, textarea').forEach(el => el.value = '');
        if (success) success.classList.remove('hidden');
        if (btn) { btn.innerHTML = orig; btn.disabled = false; }
        if (success) success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 1200);
    });
  });

  /* Favoriet-hartjes */
  document.querySelectorAll('.prop-card__fav').forEach(fav => {
    fav.addEventListener('click', (e) => {
      e.preventDefault();
      fav.classList.toggle('active');
      fav.textContent = fav.classList.contains('active') ? '♥' : '♡';
    });
  });

  /* Aanbod-filter (client-side, op data-attributen) */
  const filterForm = document.getElementById('filterbar');
  if (filterForm) {
    const cards = Array.from(document.querySelectorAll('.prop-grid .prop-card'));
    const countEl = document.getElementById('filter-count');
    const parsePrice = (v) => parseInt(String(v).replace(/[^\d]/g, ''), 10) || 0;
    function apply() {
      const type = filterForm.querySelector('[name="type"]').value;
      const buurt = filterForm.querySelector('[name="buurt"]').value;
      const kamers = parseInt(filterForm.querySelector('[name="kamers"]').value, 10) || 0;
      const maxprijs = parsePrice(filterForm.querySelector('[name="maxprijs"]').value);
      let visible = 0;
      cards.forEach(card => {
        const okType = !type || card.dataset.type === type;
        const okBuurt = !buurt || card.dataset.buurt === buurt;
        const okKamers = !kamers || (parseInt(card.dataset.kamers, 10) || 0) >= kamers;
        const okPrijs = !maxprijs || (parseInt(card.dataset.prijs, 10) || 0) <= maxprijs;
        const show = okType && okBuurt && okKamers && okPrijs;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countEl) countEl.textContent = visible;
    }
    filterForm.querySelectorAll('select, input').forEach(el => el.addEventListener('input', apply));
    filterForm.addEventListener('submit', e => { e.preventDefault(); apply(); });
    const reset = document.getElementById('filter-reset');
    if (reset) reset.addEventListener('click', () => { filterForm.reset(); apply(); });
  }

  /* Smooth scroll voor #-anchors op dezelfde pagina */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
  });

})();
