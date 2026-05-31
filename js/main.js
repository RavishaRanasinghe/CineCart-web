// ============================================
//  CINECART — main.js
//  UI Logic: Header, Cart, Wishlist, Filters,
//  Scroll, Toast, Mobile Nav, Modal
// ============================================

(function () {
  'use strict';

  // ── Sticky Header ──────────────────────────
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  // ── Mobile Nav Toggle ──────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // ── Active Nav Link ────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (
      (currentPage === '' || currentPage === 'index.html') && (href === 'index.html' || href === './') ||
      href === currentPage
    ) {
      link.classList.add('active');
    }
  });

  // ── Cart Counter ───────────────────────────
  let cartCount = 0;
  const cartBadge = document.querySelector('.cart-count');

  function updateCart(amount) {
    cartCount = Math.max(0, cartCount + amount);
    if (cartBadge) cartBadge.textContent = cartCount;
  }

  // ── Toast Notification ─────────────────────
  let toastTimer = null;

  function showToast(message, icon = '✦') {
    let toast = document.getElementById('global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'toast';
      toast.innerHTML = `<span class="toast-icon"></span><span class="toast-msg"></span>`;
      document.body.appendChild(toast);
    }
    toast.querySelector('.toast-icon').textContent = icon;
    toast.querySelector('.toast-msg').textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  // ── Add to Cart Buttons ────────────────────
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.product-card');
      const name = card?.querySelector('.product-name')?.textContent?.trim() || 'Item';
      const category = card?.querySelector('.product-franchise')?.textContent?.trim() || 'Merchandise';

      updateCart(1);
      showToast(`${name} added to cart`, '🛒');

      // Flash button feedback
      btn.textContent = 'Added ✓';
      btn.style.background = 'rgba(201,168,76,0.2)';
      btn.style.color = 'var(--gold)';
      setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.style.background = '';
        btn.style.color = '';
      }, 1800);

      // GA4 event
      if (typeof gtag === 'function') {
        gtag('event', 'add_to_cart', {
          item_name: name,
          item_category: category
        });
      }
      // Meta Pixel
      if (typeof fbq === 'function') {
        fbq('track', 'AddToCart', { content_name: name, content_category: category });
      }
    });
  });

  // ── Wishlist Buttons ───────────────────────
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.product-card');
      const name = card?.querySelector('.product-name')?.textContent?.trim() || 'Item';
      const isActive = btn.classList.toggle('active');

      btn.innerHTML = isActive
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

      if (isActive) {
        showToast(`${name} added to wishlist`, '♥');
        if (typeof gtag === 'function') {
          gtag('event', 'wishlist_add', { item_name: name });
        }
      }
    });
  });

  // ── Product Card View Tracking (IntersectionObserver) ──
  const viewedItems = new Set();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const name = card.querySelector('.product-name')?.textContent?.trim();
          if (name && !viewedItems.has(name)) {
            viewedItems.add(name);
            const category = card.querySelector('.product-franchise')?.textContent?.trim() || 'Merchandise';
            if (typeof gtag === 'function') {
              gtag('event', 'view_item', { item_name: name, item_category: category });
            }
          }
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.product-card').forEach(card => observer.observe(card));
  }

  // ── Newsletter Form ────────────────────────
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter-input');
      const email = input?.value?.trim();
      if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address', '⚠');
        return;
      }

      showToast('You\'re subscribed! Welcome to CineCart.', '✉');
      input.value = '';

      if (typeof gtag === 'function') {
        gtag('event', 'newsletter_signup', { email_domain: email.split('@')[1] });
      }
      if (typeof fbq === 'function') {
        fbq('track', 'Lead');
      }
    });
  }

  // ── Contact Form ───────────────────────────
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('[type="submit"]');
      if (submitBtn) {
        const orig = submitBtn.textContent;
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
        setTimeout(() => {
          submitBtn.textContent = orig;
          submitBtn.disabled = false;
        }, 2000);
      }

      showToast('Message sent! We\'ll get back to you soon.', '✓');
      contactForm.reset();

      const subject = contactForm.querySelector('[name="subject"]')?.value || '';
      if (typeof gtag === 'function') {
        gtag('event', 'contact_form_submit', { contact_subject: subject });
      }
      if (typeof fbq === 'function') {
        fbq('track', 'Contact');
      }
    });
  }

  // ── Footer Social Click Tracking ──────────
  document.querySelectorAll('[data-social]').forEach(link => {
    link.addEventListener('click', () => {
      const platform = link.dataset.social;
      if (typeof gtag === 'function') {
        gtag('event', 'social_click', { platform });
      }
      if (typeof fbq === 'function') {
        fbq('trackCustom', 'SocialClick', { platform });
      }
    });
  });

  // ── Product Filter (Products Page) ─────────
  const filterCategory = document.getElementById('filter-category');
  const filterFranchise = document.getElementById('filter-franchise');
  const filterChips = document.querySelectorAll('.filter-chip');
  const productCards = document.querySelectorAll('.product-card[data-category]');

  function applyFilters() {
    const catVal = filterCategory?.value?.toLowerCase() || 'all';
    const franVal = filterFranchise?.value?.toLowerCase() || 'all';

    productCards.forEach(card => {
      const cat = card.dataset.category?.toLowerCase() || '';
      const fran = card.dataset.franchise?.toLowerCase() || '';
      const matchCat = catVal === 'all' || cat === catVal;
      const matchFran = franVal === 'all' || fran === franVal;
      card.style.display = (matchCat && matchFran) ? '' : 'none';
    });
  }

  if (filterCategory) filterCategory.addEventListener('change', applyFilters);
  if (filterFranchise) filterFranchise.addEventListener('change', applyFilters);

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const chipFilter = chip.dataset.filter?.toLowerCase() || 'all';
      productCards.forEach(card => {
        const cat = card.dataset.category?.toLowerCase() || '';
        card.style.display = (chipFilter === 'all' || cat === chipFilter) ? '' : 'none';
      });
    });
  });

  // ── Scroll to Top ──────────────────────────
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Privacy Modal ──────────────────────────
  const privacyModal = document.getElementById('privacy-modal');
  const privacyTriggers = document.querySelectorAll('.privacy-trigger');
  const modalClose = document.querySelector('.modal-close');

  if (privacyModal) {
    privacyTriggers.forEach(t => {
      t.addEventListener('click', (e) => {
        e.preventDefault();
        privacyModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    if (modalClose) {
      modalClose.addEventListener('click', () => {
        privacyModal.classList.remove('open');
        document.body.style.overflow = '';
      });
    }

    privacyModal.addEventListener('click', (e) => {
      if (e.target === privacyModal) {
        privacyModal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // ── Cart button link ──────────────────────
  document.querySelectorAll('.cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(cartCount > 0 ? `${cartCount} item(s) in your cart` : 'Your cart is empty', '🎬');
    });
  });

})();
