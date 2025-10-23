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
    setupImageFallbacks();
  });
})();

// Fallbacks for images that fail to load (e.g., network/CORS blocks)
function setupImageFallbacks() {
  const placeholderSVG = encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#7c5cff'/>
          <stop offset='100%' stop-color='#5b7cff'/>
        </linearGradient>
      </defs>
      <rect width='100%' height='100%' fill='url(#g)'/>
      <g fill='white' fill-opacity='0.9' font-family='Inter, Arial, sans-serif'>
        <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='42' font-weight='700'>Image unavailable</text>
        <text x='50%' y='58%' dominant-baseline='middle' text-anchor='middle' font-size='20' fill-opacity='0.85'>Loaded fallback placeholder</text>
      </g>
    </svg>
  `);
  const fallbackSrc = `data:image/svg+xml;charset=utf-8,${placeholderSVG}`;

  document.querySelectorAll('.card-media img').forEach((img) => {
    const applyFallback = () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      img.src = fallbackSrc;
      img.removeAttribute('srcset');
      img.loading = 'eager';
      img.decoding = 'sync';
      img.alt = (img.alt || 'Product image') + ' (placeholder)';
    };

    // If an error occurs at any time
    img.addEventListener('error', applyFallback, { once: true });

    // If the image has already failed before handlers attached
    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
    } else if (!img.complete) {
      // After it loads, validate dimensions (some blockers result in 0 width)
      img.addEventListener('load', () => {
        if (img.naturalWidth === 0) applyFallback();
      }, { once: true });
    }
  });
}
