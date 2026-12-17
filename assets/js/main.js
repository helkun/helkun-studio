/* ==========================================================================
   Helkun Studio — Lightweight Vanilla JavaScript
   Theme Toggle, Mobile Nav, App Filter, Privacy Selector & Clipboard Helper
   ========================================================================== */

(function () {
  'use strict';

  var THEME_STORAGE_KEY = 'helkun-theme';
  var VALID_POLICY_APPS = ['kasnara', 'garantika', 'geoterra', 'gpscamera', 'docscan', 'netpulse', 'netshield', 'sonoraplay'];
  var toastTimer = null;

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast || !message) return;

    toast.textContent = message;
    toast.classList.add('show');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Clipboard Helper (works on HTTPS, localhost, and file:// fallback)
     ------------------------------------------------------------------------ */
  function copyToClipboard(text, successMessage) {
    if (!text) return;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMessage || 'Berhasil disalin ke clipboard');
        },
        function () {
          fallbackCopy(text, successMessage);
        }
      );
    } else {
      fallbackCopy(text, successMessage);
    }
  }

  function fallbackCopy(text, successMessage) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand('copy');
      showToast(successMessage || 'Berhasil disalin ke clipboard');
    } catch (err) {
      showToast('Gagal menyalin otomatis. Silakan salin manual.');
    }

    document.body.removeChild(textarea);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Light / Dark)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    var toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    function syncButtonLabel() {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('title', isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap');
    }

    syncButtonLabel();

    toggleBtn.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var nextTheme = isDark ? 'light' : 'dark';

      if (nextTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }

      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (e) {
        // Ignore storage errors in restricted browsing modes
      }

      syncButtonLabel();
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    var menuBtn = document.getElementById('mobileMenuBtn');
    var mobileNav = document.getElementById('mobileNav');
    if (!menuBtn || !mobileNav) return;

    function closeMenu() {
      mobileNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    var links = mobileNav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', closeMenu);
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Smooth Scrolling for Same-Page Anchors
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < anchorLinks.length; i++) {
      anchorLinks[i].addEventListener('click', function (event) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;

        var target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (window.history && window.history.pushState) {
            window.history.pushState(null, '', href);
          }
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     App Showcase Filter (index.html)
     ------------------------------------------------------------------------ */
  function initAppFilter() {
    var filterButtons = document.querySelectorAll('[data-app-filter]');
    var appCards = document.querySelectorAll('#appsGrid .app-card');
    if (!filterButtons.length || !appCards.length) return;

    for (var i = 0; i < filterButtons.length; i++) {
      filterButtons[i].addEventListener('click', function () {
        var selectedCategory = this.getAttribute('data-app-filter');

        for (var j = 0; j < filterButtons.length; j++) {
          filterButtons[j].classList.remove('active');
        }
        this.classList.add('active');

        for (var k = 0; k < appCards.length; k++) {
          var cardCategory = appCards[k].getAttribute('data-category');
          var shouldShow = selectedCategory === 'all' || cardCategory === selectedCategory;
          appCards[k].classList.toggle('is-hidden', !shouldShow);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Privacy Policy Per-App Selector & Hash Routing (privacy-policy.html)
     ------------------------------------------------------------------------ */
  function initPrivacyPolicySelector() {
    var selectorButtons = document.querySelectorAll('[data-policy-select]');
    var policyCards = document.querySelectorAll('.app-policy-card[data-app-id]');
    var copyMainBtn = document.getElementById('copyPlayConsoleLink');
    if (!selectorButtons.length || !policyCards.length) return;

    var currentSelected = 'all';

    function selectApp(appKey, options) {
      var opts = options || {};
      var normalized = VALID_POLICY_APPS.indexOf(appKey) !== -1 ? appKey : 'all';
      currentSelected = normalized;

      // Update selector chips
      for (var i = 0; i < selectorButtons.length; i++) {
        var btn = selectorButtons[i];
        var isMatch = btn.getAttribute('data-policy-select') === normalized;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
      }

      // Filter & highlight app cards
      var targetCard = null;
      for (var j = 0; j < policyCards.length; j++) {
        var card = policyCards[j];
        var cardId = card.getAttribute('data-app-id');
        if (normalized === 'all') {
          card.classList.remove('is-hidden', 'highlighted');
        } else if (cardId === normalized) {
          card.classList.remove('is-hidden');
          card.classList.add('highlighted');
          targetCard = card;
        } else {
          card.classList.add('is-hidden');
          card.classList.remove('highlighted');
        }
      }

      // Update URL hash without triggering page jump
      if (opts.updateUrl !== false && window.history && window.history.replaceState) {
        var baseUrl = window.location.pathname + window.location.search;
        var nextUrl = normalized === 'all' ? baseUrl : baseUrl + '#' + normalized;
        window.history.replaceState(null, '', nextUrl);
      }

      if (opts.scroll && targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    // Bind chip clicks
    for (var k = 0; k < selectorButtons.length; k++) {
      selectorButtons[k].addEventListener('click', function () {
        var appKey = this.getAttribute('data-policy-select');
        selectApp(appKey, { updateUrl: true, scroll: appKey !== 'all' });
      });
    }

    // Bind sticky "Salin Link untuk Play Console" button
    if (copyMainBtn) {
      copyMainBtn.addEventListener('click', function () {
        var base = window.location.href.split('#')[0];
        var urlToCopy = currentSelected === 'all' ? base : base + '#' + currentSelected;
        var label = currentSelected === 'all'
          ? 'Link Kebijakan Privasi (Semua Aplikasi) disalin!'
          : 'Link Play Console (#' + currentSelected + ') berhasil disalin!';
        copyToClipboard(urlToCopy, label);
      });
    }

    // Sync from initial URL hash (e.g., privacy-policy.html#kasnara)
    function applyHashFromUrl(shouldScroll) {
      var rawHash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
      if (VALID_POLICY_APPS.indexOf(rawHash) !== -1) {
        selectApp(rawHash, { updateUrl: false, scroll: shouldScroll });
      } else {
        selectApp('all', { updateUrl: false, scroll: false });
      }
    }

    applyHashFromUrl(Boolean(window.location.hash));

    window.addEventListener('hashchange', function () {
      applyHashFromUrl(true);
    });
  }

  /* ------------------------------------------------------------------------
     Generic Copy Buttons (Email & Per-App Hash Links)
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    var buttons = document.querySelectorAll('.copy-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var directText = this.getAttribute('data-copy-text');
        var hashTarget = this.getAttribute('data-copy-hash');
        var label = this.getAttribute('data-copy-label') || 'Disalin ke clipboard';

        if (directText) {
          copyToClipboard(directText, label);
        } else if (hashTarget) {
          var base = window.location.href.split('#')[0];
          copyToClipboard(base + '#' + hashTarget, label);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initMobileMenu();
    initSmoothScroll();
    initAppFilter();
    initPrivacyPolicySelector();
    initCopyButtons();
  });
})();
