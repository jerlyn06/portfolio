const root = document.documentElement;

try {
  root.dataset.theme =
    localStorage.getItem('portfolio-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch {}

document.addEventListener('DOMContentLoaded', () => {
  const themeButton = document.getElementById('theme');
  const menuButton = document.getElementById('menu');
  const animationButton = document.getElementById('animation-toggle');
  const nav = document.getElementById('nav');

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

  animationButton.addEventListener('click', () => {
    const paused = root.classList.toggle('animations-paused');
    animationButton.textContent = paused ? 'Resume' : 'Pause';
    animationButton.setAttribute('aria-pressed', String(paused));
    animationButton.setAttribute(
      'aria-label',
      paused ? 'Resume animations' : 'Pause animations',
    );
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
});
