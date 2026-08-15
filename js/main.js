(() => {
  'use strict';

  // Mobile nav toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  // Newsletter form
  const form = document.getElementById('newsletterForm');
  const msg = document.getElementById('newsletterMsg');

  if (form && msg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const value = input.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      if (!isValid) {
        msg.textContent = 'Merci de saisir une adresse e-mail valide.';
        msg.style.color = '#ff8fc7';
        input.focus();
        return;
      }

      msg.textContent = 'Merci ! Vérifie ta boîte mail pour ton code de -20%.';
      msg.style.color = '';
      form.reset();
    });
  }

  // Cart count demo (add-to-cart buttons)
  const cartCountEl = document.querySelector('.cart-count');
  let cartCount = cartCountEl ? parseInt(cartCountEl.textContent, 10) || 0 : 0;

  document.querySelectorAll('.add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      cartCount += 1;
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      btn.setAttribute('aria-label', btn.getAttribute('aria-label') + ' — ajouté');
      btn.textContent = '✓';
      setTimeout(() => { btn.textContent = '+'; }, 900);
    });
  });

  // Header shadow on scroll
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.style.boxShadow = window.scrollY > 4 ? '0 4px 16px rgba(0,0,0,0.25)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
