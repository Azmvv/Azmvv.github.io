/* ==========================================================================
   Azmvv — Portfolio interactions
   --------------------------------------------------------------------------
   Vanilla JavaScript, zero dependencies, no build step.

   Modules
     1. Theme (dark/light + View Transitions circular reveal)
     2. Toast notifications
     3. Copy email
     4. Live Baku clock (Asia/Baku, UTC+4)
     5. Header scrolled state
     6. Bento card spotlight (--mouse-x / --mouse-y)
     7. Terminal command palette (Ctrl+K / Cmd+K)
     8. Scroll reveal
     9. Boot
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Shared helpers
     ------------------------------------------------------------------------ */
  const GITHUB_URL = 'https://github.com/Azmvv';
  const EMAIL_FALLBACK = 'murshudazimov1@gmail.com';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /** The copy button's data-email attribute is the single source of truth. */
  function getEmail() {
    const copyBtn = document.getElementById('copy-email');
    return copyBtn?.dataset.email || EMAIL_FALLBACK;
  }

  /** Translation helper — falls back to English strings when i18n.js is absent. */
  function tr(key, fallback, vars) {
    if (typeof t === 'function') {
      const value = t(key, vars);
      if (value !== key) return value;
    }
    const template = fallback == null ? key : fallback;
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, (match, name) =>
      name in vars && vars[name] != null ? vars[name] : match
    );
  }

  function currentLanguage() {
    return typeof getCurrentLang === 'function' ? getCurrentLang() : 'en';
  }

  /* ------------------------------------------------------------------------
     1. Theme (dark/light) — persisted, synced with <html data-theme>
     ------------------------------------------------------------------------ */
  const THEME_META = { dark: '#0b0f19', light: '#f3f6fb' };

  function getActiveTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function syncThemeUi() {
    const theme = getActiveTheme();
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      const label = theme === 'dark'
        ? tr('themeToLight', 'Switch to light theme')
        : tr('themeToDark', 'Switch to dark theme');
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', THEME_META[theme]);
  }

  function toggleTheme() {
    const root = document.documentElement;
    const current = getActiveTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    const toggleBtn = document.getElementById('theme-toggle');

    const apply = () => {
      root.setAttribute('data-theme', next);
      syncThemeUi();
    };

    // Original View Transitions circular reveal, skipped for reduced motion.
    if (
      !prefersReducedMotion.matches &&
      typeof document.startViewTransition === 'function' &&
      toggleBtn
    ) {
      const rect = toggleBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      try {
        const transition = document.startViewTransition(apply);
        if (transition && transition.ready && typeof root.animate === 'function') {
          transition.ready
            .then(() => {
              root.animate(
                {
                  clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${endRadius}px at ${x}px ${y}px)`,
                  ],
                },
                { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
              );
            })
            .catch(() => {});
        }
      } catch (_) {
        apply();
      }
    } else {
      apply();
    }

    try {
      localStorage.setItem('theme', next);
    } catch (_) {
      // localStorage not available (private browsing etc.)
    }
  }

  function initTheme() {
    syncThemeUi();
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', toggleTheme);
    document.addEventListener('i18n:change', syncThemeUi);
  }

  /* ------------------------------------------------------------------------
     Language switcher (delegates translations to i18n.js)
     ------------------------------------------------------------------------ */
  function initLanguageSwitcher() {
    const buttons = $$('.lang-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (typeof setLanguage === 'function') {
          setLanguage(lang);
        } else {
          // Graceful fallback if i18n.js failed to load.
          document.documentElement.setAttribute('lang', lang);
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          try {
            localStorage.setItem('lang', lang);
          } catch (_) {}
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     1. Toast notifications
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  const TOAST_VISIBLE_MS = 2400;
  let toastHideTimer = null;
  let toastClearTimer = null;

  function showToast(message) {
    if (!toast || !toastText) return;

    window.clearTimeout(toastHideTimer);
    window.clearTimeout(toastClearTimer);

    toastText.textContent = message;
    toast.classList.add('is-visible');

    toastHideTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      // Clear after the fade-out so an identical message is announced next time.
      toastClearTimer = window.setTimeout(() => {
        toastText.textContent = '';
      }, 320);
    }, TOAST_VISIBLE_MS);
  }

  /* ------------------------------------------------------------------------
     2. Copy email
     ------------------------------------------------------------------------ */
  let copyResetTimer = null;
  let isCopied = false;

  function updateCopyHint() {
    const copyBtn = document.getElementById('copy-email');
    if (!copyBtn) return;
    const hint = $('.copy-btn-hint-text', copyBtn);
    if (hint) {
      hint.textContent = isCopied
        ? tr('copiedLabel', 'Copied')
        : tr('copyLabel', 'Copy');
    }
  }

  async function copyText(text) {
    // Preferred path: async Clipboard API (requires a secure context).
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Permission denied or clipboard unavailable — try the legacy path.
      }
    }

    // Fallback for non-secure contexts (e.g. opening index.html via file://).
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.setAttribute('aria-hidden', 'true');
    helper.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;';
    document.body.appendChild(helper);
    helper.select();
    helper.setSelectionRange(0, helper.value.length);

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_) {
      copied = false;
    }
    helper.remove();
    return copied;
  }

  async function handleCopyEmail() {
    const email = getEmail();
    const copied = await copyText(email);

    if (!copied) {
      showToast(tr('copyBlocked', 'Copy blocked — email: {email}', { email }));
      return;
    }

    showToast(tr('toastCopied', 'Copied to clipboard'));

    const copyBtn = document.getElementById('copy-email');
    if (!copyBtn) return;

    copyBtn.classList.add('is-copied');
    isCopied = true;
    updateCopyHint();

    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      isCopied = false;
      updateCopyHint();
    }, 2000);
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email');
    if (copyBtn) copyBtn.addEventListener('click', handleCopyEmail);
    updateCopyHint();
    document.addEventListener('i18n:change', updateCopyHint);
  }

  /* ------------------------------------------------------------------------
     3. Live Baku clock (Asia/Baku, UTC+4)
     ------------------------------------------------------------------------ */
  function initClock() {
    const clockEl = document.getElementById('baku-clock');
    const dateEl = document.getElementById('baku-date');
    if (!clockEl) return;

    // Baku is fixed UTC+4 (no DST). Chromium's ICU data for az-AZ renders
    // abbreviated months/weekdays as fallback tokens ("M12", "Fri"), so the
    // Azerbaijani date line is formatted from explicit tables instead.
    const AZ_WEEKDAYS = ['B.', 'B.e.', 'Ç.a.', 'Ç.', 'C.a.', 'C.', 'Ş.'];
    const AZ_MONTHS = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'İyn', 'İyl', 'Avq', 'Sen', 'Okt', 'Noy', 'Dek'];

    let timeFormat;
    let dateFormat;

    const buildFormats = () => {
      const lang = currentLanguage();
      const locale = lang === 'ru' ? 'ru-RU' : 'en-GB';
      timeFormat = new Intl.DateTimeFormat(locale, {
        timeZone: 'Asia/Baku',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      dateFormat = new Intl.DateTimeFormat(locale, {
        timeZone: 'Asia/Baku',
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    };

    const formatBakuDate = (now) => {
      if (currentLanguage() !== 'az') return dateFormat.format(now);
      const baku = new Date(now.getTime() + 4 * 60 * 60 * 1000);
      return `${AZ_WEEKDAYS[baku.getUTCDay()]}, ${String(baku.getUTCDate()).padStart(2, '0')} ${AZ_MONTHS[baku.getUTCMonth()]} ${baku.getUTCFullYear()}`;
    };

    const render = () => {
      const now = new Date();
      clockEl.textContent = timeFormat.format(now);
      clockEl.dateTime = now.toISOString();
      if (dateEl) dateEl.textContent = formatBakuDate(now);
    };

    buildFormats();
    document.addEventListener('i18n:change', () => {
      buildFormats();
      render();
    });

    // Re-align to the wall-clock second on every tick so the display never drifts.
    const tick = () => {
      render();
      window.setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
    };

    tick();
  }

  /* ------------------------------------------------------------------------
     4. Header scrolled state
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ------------------------------------------------------------------------
     5. Bento card spotlight
     ------------------------------------------------------------------------ */
  function initSpotlight() {
    const cards = $$('[data-spotlight]');

    cards.forEach((card) => {
      let frame = null;
      let pointerX = 0;
      let pointerY = 0;

      // One style write per animation frame, using the latest pointer position.
      const paint = () => {
        frame = null;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${pointerX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${pointerY - rect.top}px`);
      };

      card.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (frame === null) frame = window.requestAnimationFrame(paint);
      });

      card.addEventListener('pointerleave', () => {
        if (frame !== null) {
          window.cancelAnimationFrame(frame);
          frame = null;
        }
        card.style.removeProperty('--mouse-x');
        card.style.removeProperty('--mouse-y');
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Terminal command palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function initPalette() {
    const overlay = document.getElementById('palette');
    const openBtn = document.getElementById('palette-open');
    const input = document.getElementById('palette-input');
    const list = document.getElementById('palette-list');
    const empty = document.getElementById('palette-empty');
    const closeBtn = overlay ? $('[data-palette-close]', overlay) : null;

    if (!overlay || !input || !list) return;

    const scrollBehavior = () => (prefersReducedMotion.matches ? 'auto' : 'smooth');

    const scrollToSection = (selector) => {
      if (selector === '#top') {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
        return;
      }
      const target = $(selector);
      if (target) target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    };

    // Core command order is fixed; labels/descriptions/hints come from i18n.js.
    const COMMAND_SPECS = [
      {
        id: 'whoami',
        name: 'whoami',
        descKey: 'cmdWhoamiDesc',
        hintKey: 'cmdWhoamiHint',
        kwKey: 'cmdWhoamiKeywords',
        fallbackDesc: 'Jump to the top — bio and intro',
        fallbackHint: '↑ top',
        fallbackKeywords: 'about home hero profile bio intro',
        run: () => scrollToSection('#top'),
      },
      {
        id: 'projects',
        name: 'projects',
        descKey: 'cmdProjectsDesc',
        hintKey: 'cmdProjectsHint',
        kwKey: 'cmdProjectsKeywords',
        fallbackDesc: 'Jump to selected projects',
        fallbackHint: '↓ work',
        fallbackKeywords: 'work case studies dclocate earthquake lstm security tooling',
        run: () => scrollToSection('#projects'),
      },
      {
        id: 'stack',
        name: 'stack',
        descKey: 'cmdStackDesc',
        hintKey: 'cmdStackHint',
        kwKey: 'cmdStackKeywords',
        fallbackDesc: 'Jump to the technical stack',
        fallbackHint: '↓ skills',
        fallbackKeywords: 'skills tools technologies backend frontend data security',
        run: () => scrollToSection('#stack'),
      },
      {
        id: 'education',
        name: 'education',
        descKey: 'cmdEducationDesc',
        hintKey: 'cmdEducationHint',
        kwKey: 'cmdEducationKeywords',
        fallbackDesc: 'Jump to education and degree',
        fallbackHint: '↓ study',
        fallbackKeywords: 'university degree western caspian bachelor computer science academic',
        run: () => scrollToSection('#education'),
      },
      {
        id: 'courses',
        name: 'courses',
        descKey: 'cmdCoursesDesc',
        hintKey: 'cmdCoursesHint',
        kwKey: 'cmdCoursesKeywords',
        fallbackDesc: 'Jump to courses and training',
        fallbackHint: '↓ training',
        fallbackKeywords: 'millisec peerstack red team fullstack web development programs',
        run: () => scrollToSection('#courses'),
      },
      {
        id: 'certificates',
        name: 'certificates',
        descKey: 'cmdCertificatesDesc',
        hintKey: 'cmdCertificatesHint',
        kwKey: 'cmdCertificatesKeywords',
        fallbackDesc: 'Jump to certificates and credentials',
        fallbackHint: '↓ certs',
        fallbackKeywords: 'certs credentials qwasar google cloud ibm codio coursera verify',
        run: () => scrollToSection('#certificates'),
      },
      {
        id: 'copy-email',
        name: 'copy-email',
        descKey: 'cmdCopyDesc',
        hintKey: 'cmdCopyHint',
        kwKey: 'cmdCopyKeywords',
        fallbackDesc: 'Copy email address to clipboard',
        fallbackHint: 'copy',
        fallbackKeywords: 'mail contact email clipboard',
        run: () => {
          handleCopyEmail();
        },
      },
      {
        id: 'github',
        name: 'github',
        descKey: 'cmdGithubDesc',
        hintKey: 'cmdGithubHint',
        kwKey: 'cmdGithubKeywords',
        fallbackDesc: 'Open github.com/Azmvv in a new tab',
        fallbackHint: '↗ open',
        fallbackKeywords: 'git repos source profile',
        run: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer'),
      },
    ];

    const getCommands = () =>
      COMMAND_SPECS.map((spec) => ({
        id: spec.id,
        name: spec.name,
        description: tr(spec.descKey, spec.fallbackDesc),
        hint: tr(spec.hintKey, spec.fallbackHint),
        keywords: `${spec.fallbackKeywords} ${tr(spec.kwKey, '')}`,
        run: spec.run,
      }));

    let commands = getCommands();
    let results = commands.slice();
    let activeIndex = 0;
    let lastFocused = null;

    const filterCommands = (rawQuery) => {
      const query = rawQuery.trim().toLowerCase();
      if (!query) return commands.slice();
      return commands.filter((command) =>
        `${command.name} ${command.description} ${command.keywords}`.toLowerCase().includes(query)
      );
    };

    const buildOption = (command, index) => {
      const option = document.createElement('li');
      option.className = 'cmd-option';
      option.id = `cmd-${command.id}`;
      option.dataset.index = String(index);
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');

      const name = document.createElement('span');
      name.className = 'cmd-name';
      const prompt = document.createElement('span');
      prompt.className = 'cmd-prompt';
      prompt.setAttribute('aria-hidden', 'true');
      prompt.textContent = '$';
      name.append(prompt, command.name);

      const desc = document.createElement('span');
      desc.className = 'cmd-desc';
      desc.textContent = command.description;

      const hint = document.createElement('span');
      hint.className = 'cmd-hint';
      hint.textContent = command.hint;

      option.append(name, desc, hint);
      return option;
    };

    const syncSelection = (scrollIntoView) => {
      $$('.cmd-option', list).forEach((option, index) => {
        const selected = index === activeIndex;
        option.setAttribute('aria-selected', selected ? 'true' : 'false');
        if (selected) {
          input.setAttribute('aria-activedescendant', option.id);
          if (scrollIntoView) option.scrollIntoView({ block: 'nearest' });
        }
      });
    };

    const renderList = () => {
      list.replaceChildren(...results.map(buildOption));

      if (results.length === 0) {
        list.hidden = true;
        input.setAttribute('aria-activedescendant', '');
        if (empty) {
          empty.hidden = false;
          empty.textContent = tr(
            'paletteEmpty',
            'bash: {query}: command not found. Try whoami, projects, stack, education, courses, certificates, copy-email, or github.',
            { query: input.value.trim() }
          );
        }
        return;
      }

      list.hidden = false;
      if (empty) empty.hidden = true;
      syncSelection(false);
    };

    const moveSelection = (step) => {
      if (results.length === 0) return;
      activeIndex = (activeIndex + step + results.length) % results.length;
      syncSelection(true);
    };

    // Lock the page behind the palette, padding for the vanishing scrollbar so
    // the layout does not jump when the overlay opens.
    const lockPageScroll = () => {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = scrollbarWidth > 0 ? `${scrollbarWidth}px` : '';
      document.body.classList.add('palette-open');
    };

    const unlockPageScroll = () => {
      document.body.classList.remove('palette-open');
      document.body.style.paddingRight = '';
    };

    function openPalette() {
      if (!overlay.hidden) return;

      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

      overlay.hidden = false;
      lockPageScroll();

      input.value = '';
      results = commands.slice();
      activeIndex = 0;
      renderList();
      input.focus();
    }

    function closePalette() {
      if (overlay.hidden) return;

      overlay.hidden = true;
      unlockPageScroll();
      input.setAttribute('aria-activedescendant', '');

      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
      lastFocused = null;
    }

    const execute = (command) => {
      if (!command) return;
      closePalette();
      command.run();
    };

    // --- Wiring -----------------------------------------------------------

    input.addEventListener('input', () => {
      results = filterCommands(input.value);
      activeIndex = 0;
      renderList();
    });

    list.addEventListener('click', (event) => {
      const option = event.target instanceof Element ? event.target.closest('.cmd-option') : null;
      if (!option) return;
      execute(results[Number(option.dataset.index)]);
    });

    list.addEventListener('pointermove', (event) => {
      const option = event.target instanceof Element ? event.target.closest('.cmd-option') : null;
      if (!option) return;
      const index = Number(option.dataset.index);
      if (index !== activeIndex) {
        activeIndex = index;
        syncSelection(false);
      }
    });

    openBtn?.addEventListener('click', openPalette);
    closeBtn?.addEventListener('click', () => closePalette());

    // Re-localize command labels/descriptions/hints live if the language changes.
    document.addEventListener('i18n:change', () => {
      commands = getCommands();
      results = filterCommands(input.value);
      activeIndex = Math.max(0, Math.min(activeIndex, results.length - 1));
      renderList();
    });

    // Click on the dimmed backdrop closes the palette (mousedown avoids
    // closing while the user drags a text selection out of the input).
    overlay.addEventListener('mousedown', (event) => {
      if (event.target === overlay) closePalette();
    });

    document.addEventListener('keydown', (event) => {
      // Global shortcut: Ctrl+K / Cmd+K toggles the palette from anywhere.
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (overlay.hidden) openPalette();
        else closePalette();
        return;
      }

      if (overlay.hidden) return;

      switch (event.key) {
        case 'Escape':
          event.preventDefault();
          closePalette();
          break;

        case 'ArrowDown':
          event.preventDefault();
          moveSelection(1);
          break;

        case 'ArrowUp':
          event.preventDefault();
          moveSelection(-1);
          break;

        case 'Home':
          if (results.length > 0) {
            event.preventDefault();
            activeIndex = 0;
            syncSelection(true);
          }
          break;

        case 'End':
          if (results.length > 0) {
            event.preventDefault();
            activeIndex = results.length - 1;
            syncSelection(true);
          }
          break;

        case 'Enter':
          // Let the close button handle its own Enter/Space activation.
          if (document.activeElement === closeBtn) return;
          event.preventDefault();
          execute(results[activeIndex]);
          break;

        case 'Tab': {
          // Focus trap: the dialog only exposes the search input and close button.
          const focusable = [input, closeBtn].filter(Boolean);
          event.preventDefault();
          const currentIndex = focusable.indexOf(document.activeElement);
          const nextIndex =
            (currentIndex + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
          focusable[nextIndex].focus();
          break;
        }

        default:
          break;
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = $$('.reveal');
    if (items.length === 0) return;

    const revealAll = () => items.forEach((item) => item.classList.add('is-visible'));

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          // Stagger cards that enter the viewport together (capped for long lists).
          entry.target.style.setProperty('--reveal-delay', `${Math.min(order, 5) * 70}ms`);
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
          order += 1;
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    items.forEach((item) => observer.observe(item));
  }

  /* ------------------------------------------------------------------------
     8. Boot
     ------------------------------------------------------------------------ */
  function initYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function init() {
    initReveal(); // first, so content is never left hidden if a later module fails
    initTheme();
    initLanguageSwitcher();
    if (typeof initLanguage === 'function') initLanguage();
    initHeader();
    initSpotlight();
    initClock();
    initCopyEmail();
    initPalette();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
