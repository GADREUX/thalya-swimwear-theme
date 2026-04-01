/**
 * THALYA SWIMWEAR — Theme JavaScript
 * "You can't always go to Brasil — but you can wear it."
 */

(function () {
  'use strict';

  /* ============================
     Theme Mode Toggle
     ============================ */
  function initThemeToggle() {
    var toggles = document.querySelectorAll('[data-theme-toggle]');
    toggles.forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        var html = document.documentElement;
        var current = html.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('thalya-theme-mode', next);

        // Swap hero images
        document.querySelectorAll('.hero-img-light, .hero-img-dark').forEach(function (img) {
          if (img.classList.contains('hero-img-' + next)) {
            img.style.display = 'block';
          } else {
            img.style.display = 'none';
          }
        });
      });
    });
  }

  /* ============================
     Scroll Reveal
     ============================ */
  function initScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================
     Header Scroll Effect
     ============================ */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var lastScroll = 0;
    window.addEventListener('scroll', function () {
      var currentScroll = window.pageYOffset;
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    });
  }

  /* ============================
     Mobile Menu
     ============================ */
  function initMobileMenu() {
    var openBtn = document.querySelector('[data-mobile-menu-open]');
    var closeBtn = document.querySelector('[data-mobile-menu-close]');
    var mobileNav = document.querySelector('.mobile-nav');
    if (!openBtn || !mobileNav) return;

    openBtn.addEventListener('click', function () {
      mobileNav.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    function closeMenu() {
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  /* ============================
     Cart Drawer
     ============================ */
  function initCartDrawer() {
    var openBtns = document.querySelectorAll('[data-cart-open]');
    var closeBtn = document.querySelector('[data-cart-close]');
    var overlay = document.querySelector('.cart-drawer-overlay');
    var drawer = document.querySelector('.cart-drawer');
    if (!drawer) return;

    function openCart() {
      if (overlay) overlay.classList.add('active');
      drawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeCart() {
      if (overlay) overlay.classList.remove('active');
      drawer.classList.remove('active');
      document.body.style.overflow = '';
    }

    openBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openCart();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeCart);
    if (overlay) overlay.addEventListener('click', closeCart);
  }

  /* ============================
     Search Overlay
     ============================ */
  function initSearch() {
    var openBtn = document.querySelector('[data-search-open]');
    var closeBtn = document.querySelector('.search-overlay-close');
    var overlay = document.querySelector('.search-overlay');
    if (!overlay) return;

    if (openBtn) {
      openBtn.addEventListener('click', function (e) {
        e.preventDefault();
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        var input = overlay.querySelector('input');
        if (input) setTimeout(function() { input.focus(); }, 300);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('active')) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  /* ============================
     Product Gallery
     ============================ */
  function initProductGallery() {
    var thumbs = document.querySelectorAll('.product-gallery-thumbs button');
    var mainImg = document.querySelector('.product-gallery-main img');
    if (!thumbs.length || !mainImg) return;

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        thumbs.forEach(function (t) { t.classList.remove('active'); });
        this.classList.add('active');
        var newSrc = this.querySelector('img').getAttribute('data-full-src') ||
                     this.querySelector('img').src;
        mainImg.src = newSrc;
      });
    });
  }

  /* ============================
     Product Variant Selection
     ============================ */
  function initVariantSelector() {
    document.querySelectorAll('.variant-options').forEach(function (group) {
      group.querySelectorAll('.variant-option').forEach(function (option) {
        option.addEventListener('click', function () {
          group.querySelectorAll('.variant-option').forEach(function (o) {
            o.classList.remove('active');
          });
          this.classList.add('active');
        });
      });
    });
  }

  /* ============================
     Marquee / Text Ticker
     ============================ */
  function initMarquee() {
    document.querySelectorAll('.marquee-inner').forEach(function (inner) {
      var clone = inner.cloneNode(true);
      inner.parentNode.appendChild(clone);
    });
  }

  /* ============================
     Announcement Bar Dismiss
     ============================ */
  function initAnnouncementBar() {
    var dismissBtn = document.querySelector('[data-announcement-dismiss]');
    if (!dismissBtn) return;
    dismissBtn.addEventListener('click', function () {
      var bar = this.closest('.announcement-bar');
      if (bar) {
        bar.style.maxHeight = bar.offsetHeight + 'px';
        requestAnimationFrame(function() {
          bar.style.transition = 'max-height 0.4s ease, opacity 0.4s ease';
          bar.style.maxHeight = '0';
          bar.style.opacity = '0';
          bar.style.overflow = 'hidden';
        });
      }
    });
  }

  /* ============================
     Add to Cart (AJAX)
     ============================ */
  function initAddToCart() {
    document.querySelectorAll('form[action="/cart/add"]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var formData = new FormData(form);
        var submitBtn = form.querySelector('[type="submit"]');
        var originalText = submitBtn ? submitBtn.textContent : '';

        if (submitBtn) {
          submitBtn.textContent = 'Adding...';
          submitBtn.disabled = true;
        }

        fetch('/cart/add.js', {
          method: 'POST',
          body: formData,
        })
          .then(function (r) { return r.json(); })
          .then(function () {
            if (submitBtn) {
              submitBtn.textContent = 'Added ✓';
              setTimeout(function () {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
              }, 2000);
            }
            // Update cart count
            fetch('/cart.js')
              .then(function (r) { return r.json(); })
              .then(function (cart) {
                document.querySelectorAll('[data-cart-count]').forEach(function (el) {
                  el.textContent = cart.item_count;
                  if (cart.item_count > 0) el.style.display = 'flex';
                });
              });
          })
          .catch(function () {
            if (submitBtn) {
              submitBtn.textContent = originalText;
              submitBtn.disabled = false;
            }
          });
      });
    });
  }

  /* ============================
     Init Everything on DOM Ready
     ============================ */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initScrollReveal();
    initHeaderScroll();
    initMobileMenu();
    initCartDrawer();
    initSearch();
    initProductGallery();
    initVariantSelector();
    initMarquee();
    initAnnouncementBar();
    initAddToCart();
  });
})();
