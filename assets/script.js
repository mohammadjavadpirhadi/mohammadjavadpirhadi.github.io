(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  const progressBar = document.getElementById('scroll-progress-bar');

  // Keep the selected appearance between visits, while respecting system preference initially.
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('mj-theme'); } catch (_) {}
  if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) root.dataset.theme = 'dark';

  function syncThemeLabel() {
    const dark = root.dataset.theme === 'dark';
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#101817' : '#f5f6f1');
  }
  syncThemeLabel();
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mj-theme', root.dataset.theme); } catch (_) {}
    syncThemeLabel();
  });

  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));

  // Publication filters.
  const filterButtons = Array.from(document.querySelectorAll('.filter-button'));
  const publications = Array.from(document.querySelectorAll('.publication-item'));
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    publications.forEach(item => {
      const matches = filter === 'all'
        || (filter === 'first' && item.dataset.first === 'true')
        || (filter === 'video' && item.dataset.category === 'video')
        || (filter === 'systems' && item.dataset.category === 'systems');
      item.classList.toggle('is-hidden', !matches);
    });
  }));

  // Scroll progress and current section indication.
  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, value))}%`;
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-30% 0px -58% 0px' });
    sections.forEach(section => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('in-view'));
  }

  document.getElementById('current-year').textContent = new Date().getFullYear();
})();
