const root = document.documentElement;

try {
  root.dataset.theme =
    localStorage.getItem('portfolio-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch {}

document.addEventListener('DOMContentLoaded', () => {
  const themeButton = document.getElementById('theme');
  const menuButton = document.getElementById('menu');
  const nav = document.getElementById('nav');
  const nameFlip = document.querySelector('.name-flip');

  function syncThemeButton() {
    const dark = root.dataset.theme === 'dark';
    themeButton.textContent = dark ? '☀' : '☾';
    themeButton.setAttribute(
      'aria-label',
      dark ? 'Switch to light mode' : 'Switch to dark mode',
    );
  }

  syncThemeButton();

  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('portfolio-theme', root.dataset.theme);
    } catch {}
    syncThemeButton();
  });

  menuButton.addEventListener('click', () => {
    menuButton.setAttribute(
      'aria-expanded',
      String(nav.classList.toggle('open')),
    );
  });

  nav.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });

  if (nameFlip) {
    const prefersReducedMotion = matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    let activeLanguage = 'en';
    let rotationTimer;

    function syncNameRotation() {
      window.clearInterval(rotationTimer);
      activeLanguage = 'en';
      nameFlip.dataset.activeLanguage = activeLanguage;

      if (prefersReducedMotion.matches) {
        return;
      }

      rotationTimer = window.setInterval(() => {
        activeLanguage = activeLanguage === 'en' ? 'ta' : 'en';
        nameFlip.dataset.activeLanguage = activeLanguage;
      }, 4000);
    }

    syncNameRotation();
    prefersReducedMotion.addEventListener('change', syncNameRotation);
  }
});
