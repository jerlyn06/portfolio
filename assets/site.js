const root = document.documentElement;

try {
  root.dataset.theme =
    localStorage.getItem('portfolio-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch {}

root.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const themeButton = document.getElementById('theme');
  const menuButton = document.getElementById('menu');
  const nav = document.getElementById('nav');

  function syncThemeButton() {
    const dark = root.dataset.theme === 'dark';
    themeButton.setAttribute(
      'aria-label',
      dark ? 'Switch to light mode' : 'Switch to dark mode',
    );
  }

  syncThemeButton();

  function syncMenuButton() {
    const expanded = nav.classList.contains('open');
    menuButton.setAttribute('aria-expanded', String(expanded));
    menuButton.setAttribute(
      'aria-label',
      expanded ? 'Close navigation' : 'Open navigation',
    );
  }

  syncMenuButton();

  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('portfolio-theme', root.dataset.theme);
    } catch {}
    syncThemeButton();
  });

  menuButton.addEventListener('click', () => {
    nav.classList.toggle('open');
    syncMenuButton();
  });

  nav.addEventListener('click', () => {
    nav.classList.remove('open');
    syncMenuButton();
  });
});
