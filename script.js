// Code the Vibe – Theme toggle and fade-in animations
(function () {
  const storageKey = 'ctv-theme';

  const isDarkPreferred = () => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const getStoredTheme = () => {
    try { return localStorage.getItem(storageKey); } catch (_) { return null; }
  };
  const storeTheme = (theme) => {
    try { localStorage.setItem(storageKey, theme); } catch (_) {}
  };

  const applyTheme = (theme) => {
    const body = document.body;
    const toggle = document.getElementById('themeToggle');
    const isDark = theme === 'dark';
    body.classList.toggle('dark', isDark);
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(isDark));
      const label = toggle.querySelector('.label');
      const icon = toggle.querySelector('.icon');
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
      if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    }
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  };

  // Initialize theme
  const initTheme = () => {
    const stored = getStoredTheme();
    const initial = stored || (isDarkPreferred() ? 'dark' : 'light');
    applyTheme(initial);
  };

  // Toggle handler
  const setupToggle = () => {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      const next = isDark ? 'dark' : 'light';
      applyTheme(next);
      storeTheme(next);
    });
  };

  // Fade-in on intersection
  const setupFadeIn = () => {
    const nodes = document.querySelectorAll('.fade');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(n => n.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          const delay = parseFloat(e.target.getAttribute('data-delay') || '0');
          e.target.style.transitionDelay = `${delay}s`;
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.15 });
    nodes.forEach(n => io.observe(n));
  };

  // Respect system changes if user hasn't explicitly chosen
  const watchSystemTheme = () => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (!mql || typeof mql.addEventListener !== 'function') return;
    mql.addEventListener('change', () => {
      const stored = getStoredTheme();
      if (!stored) applyTheme(mql.matches ? 'dark' : 'light');
    });
  };

  // Boot
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setupToggle();
    setupFadeIn();
    watchSystemTheme();
  });
})();
