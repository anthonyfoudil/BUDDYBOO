(() => {
  'use strict';

  // Gallery thumbnail selection (visual state only — single illustrative image)
  const thumbs = document.querySelectorAll('.gallery__thumb[role="tab"]');
  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      thumb.classList.add('is-active');
      thumb.setAttribute('aria-selected', 'true');
    });
  });

  // Format price sync
  const formatInputs = document.querySelectorAll('input[name="format"]');
  const mainPriceEl = document.getElementById('mainPrice');
  const stickyFormat = document.getElementById('stickyFormat');
  const stickyPriceEl = document.getElementById('stickyPrice');
  const qtyValueEl = document.getElementById('qtyValue');

  const formatEuro = (n) => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '€';

  const currentQty = () => parseInt(qtyValueEl ? qtyValueEl.textContent : '1', 10) || 1;

  const updatePrices = (unitPrice) => {
    const total = unitPrice * currentQty();
    if (mainPriceEl) mainPriceEl.textContent = formatEuro(total);
    if (stickyPriceEl) stickyPriceEl.textContent = formatEuro(total);
  };

  formatInputs.forEach((input) => {
    input.addEventListener('change', () => {
      const price = parseFloat(input.dataset.price);
      updatePrices(price);
      if (stickyFormat) stickyFormat.value = input.value;
    });
  });

  if (stickyFormat) {
    stickyFormat.addEventListener('change', () => {
      const opt = stickyFormat.options[stickyFormat.selectedIndex];
      const price = parseFloat(opt.dataset.price);
      updatePrices(price);
      const matching = document.querySelector(`input[name="format"][value="${stickyFormat.value}"]`);
      if (matching) matching.checked = true;
    });
  }

  const getCheckedPrice = () => {
    const checked = document.querySelector('input[name="format"]:checked');
    return checked ? parseFloat(checked.dataset.price) : 0;
  };

  // Quantity stepper
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');

  if (qtyMinus && qtyPlus && qtyValueEl) {
    qtyMinus.addEventListener('click', () => {
      const val = Math.max(1, currentQty() - 1);
      qtyValueEl.textContent = String(val);
      updatePrices(getCheckedPrice());
    });
    qtyPlus.addEventListener('click', () => {
      const val = Math.min(20, currentQty() + 1);
      qtyValueEl.textContent = String(val);
      updatePrices(getCheckedPrice());
    });
  }

  // Sticky bar visibility
  const stickyBar = document.getElementById('stickyBar');
  const addToCartMain = document.getElementById('addToCartMain');

  if (stickyBar && addToCartMain) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const show = !entry.isIntersecting;
        stickyBar.classList.toggle('is-visible', show);
        stickyBar.setAttribute('aria-hidden', String(!show));
      },
      { rootMargin: '-64px 0px 0px 0px' }
    );
    observer.observe(addToCartMain);
  }

  // Add to cart demo feedback
  const cartCountEl = document.querySelector('.cart-count');
  let cartCount = cartCountEl ? parseInt(cartCountEl.textContent, 10) || 0 : 0;

  const addToCart = (btn) => {
    cartCount += currentQty();
    if (cartCountEl) cartCountEl.textContent = String(cartCount);
    const original = btn.textContent;
    btn.textContent = 'Ajouté ✓';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
    }, 1200);
  };

  const addMainBtn = document.getElementById('addToCartMain');
  if (addMainBtn) {
    const originalHTML = addMainBtn.innerHTML;
    addMainBtn.addEventListener('click', () => {
      cartCount += currentQty();
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      addMainBtn.innerHTML = 'Ajouté au panier ✓';
      addMainBtn.disabled = true;
      setTimeout(() => {
        addMainBtn.innerHTML = originalHTML;
        addMainBtn.disabled = false;
      }, 1200);
    });
  }

  const addStickyBtn = document.getElementById('addToCartSticky');
  if (addStickyBtn) {
    addStickyBtn.addEventListener('click', () => addToCart(addStickyBtn));
  }

  document.querySelectorAll('.accessory-card .add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      cartCount += 1;
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      btn.textContent = '✓';
      setTimeout(() => { btn.textContent = '+'; }, 900);
    });
  });
})();
