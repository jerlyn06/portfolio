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

  const perspectiveLists = [...document.querySelectorAll('[data-perspectives]')];
  const perspectiveCount = document.getElementById('perspectives-count');
  const articlePage = document.getElementById('perspective-page');

  if (perspectiveLists.length) {
    loadPerspectives()
      .then((perspectives) => {
        perspectiveLists.forEach((list) => {
          const entries =
            list.dataset.perspectives === 'recent'
              ? perspectives.slice(0, Number(list.dataset.limit) || 3)
              : perspectives;
          renderPerspectiveList(list, entries);
        });

        if (perspectiveCount) {
          perspectiveCount.textContent = `${perspectives.length} ${
            perspectives.length === 1 ? 'perspective' : 'perspectives'
          } · Newest first`;
        }
      })
      .catch((error) => {
        console.error('Unable to load perspectives.', error);
        perspectiveLists.forEach((list) =>
          showPerspectiveMessage(
            list,
            'Perspectives could not be loaded. Please try again later.',
          ),
        );
        if (perspectiveCount) {
          perspectiveCount.textContent = 'Perspectives could not be loaded.';
        }
      });
  }

  if (articlePage) {
    renderPerspectivePage(articlePage);
  }
});

const perspectiveIndexUrl = new URL('perspectives/index.json', document.baseURI);
const perspectiveSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const perspectiveMonthNames = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

async function loadPerspectives() {
  const response = await fetch(perspectiveIndexUrl);
  if (!response.ok) {
    throw new Error(`Perspective index request failed with ${response.status}.`);
  }

  const entries = await response.json();
  if (!Array.isArray(entries)) {
    throw new Error('Perspective index must be a JSON array.');
  }

  const slugs = new Set();
  const perspectives = entries.map((entry) => {
    if (
      !entry ||
      typeof entry.slug !== 'string' ||
      !perspectiveSlugPattern.test(entry.slug) ||
      typeof entry.title !== 'string' ||
      !entry.title.trim() ||
      typeof entry.summary !== 'string' ||
      !entry.summary.trim() ||
      typeof entry.date !== 'string' ||
      !isIsoDate(entry.date)
    ) {
      throw new Error('Perspective index contains invalid metadata.');
    }

    if (slugs.has(entry.slug)) {
      throw new Error(`Duplicate perspective slug: ${entry.slug}.`);
    }
    slugs.add(entry.slug);

    let originalUrl = null;
    if (entry.original_url !== undefined && entry.original_url !== '') {
      if (typeof entry.original_url !== 'string') {
        throw new Error(`Invalid original URL for ${entry.slug}.`);
      }

      const parsedUrl = new URL(entry.original_url);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        throw new Error(`Invalid original URL for ${entry.slug}.`);
      }
      originalUrl = parsedUrl.href;
    }

    return {
      slug: entry.slug,
      title: entry.title,
      date: entry.date,
      summary: entry.summary,
      originalUrl,
    };
  });

  return perspectives.sort((first, second) =>
    second.date.localeCompare(first.date),
  );
}

function isIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function formatPerspectiveDate(value) {
  const [year, month, day] = value.split('-');
  return `${day}-${perspectiveMonthNames[Number(month) - 1]}-${year.slice(-2)}`;
}

function renderPerspectiveList(container, perspectives) {
  if (!perspectives.length) {
    showPerspectiveMessage(container, 'No perspectives published yet.');
    return;
  }

  const fragment = document.createDocumentFragment();
  perspectives.forEach((perspective) => {
    const article = document.createElement('article');
    article.className = 'article';

    const date = document.createElement('time');
    date.className = 'date';
    date.dateTime = perspective.date;
    date.textContent = formatPerspectiveDate(perspective.date);

    const details = document.createElement('div');
    const heading = document.createElement('h3');
    const titleLink = document.createElement('a');
    titleLink.href = perspectiveHref(perspective.slug);
    titleLink.textContent = perspective.title;
    heading.append(titleLink);

    const summary = document.createElement('p');
    summary.textContent = perspective.summary;
    details.append(heading, summary);

    const readLink = document.createElement('a');
    readLink.href = perspectiveHref(perspective.slug);
    readLink.setAttribute('aria-label', `Read: ${perspective.title}`);
    readLink.append(createArrowIcon());

    article.append(date, details, readLink);
    fragment.append(article);
  });
  container.replaceChildren(fragment);
}

function showPerspectiveMessage(container, message) {
  const status = document.createElement('p');
  status.className = 'perspectives-status';
  status.setAttribute('role', 'status');
  status.textContent = message;
  container.replaceChildren(status);
}

function perspectiveHref(slug) {
  const url = new URL('perspective.html', document.baseURI);
  url.searchParams.set('article', slug);
  return url.href;
}

function createArrowIcon() {
  const namespace = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(namespace, 'svg');
  icon.setAttribute('class', 'arrow-icon');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  icon.setAttribute('viewBox', '0 0 16 16');

  const path = document.createElementNS(namespace, 'path');
  path.setAttribute('d', 'M4 12 12 4M5 4h7v7');
  icon.append(path);
  return icon;
}

async function renderPerspectivePage(container) {
  const status = document.getElementById('perspective-status');
  status.hidden = false;
  const slug = new URLSearchParams(location.search).get('article');

  if (!slug || !perspectiveSlugPattern.test(slug)) {
    status.textContent = 'This perspective does not exist.';
    return;
  }

  let perspectives;
  try {
    perspectives = await loadPerspectives();
  } catch (error) {
    console.error('Unable to load the perspective index.', error);
    status.textContent = 'Perspectives could not be loaded. Please try again later.';
    return;
  }

  const index = perspectives.findIndex((perspective) => perspective.slug === slug);
  if (index === -1) {
    status.textContent = 'This perspective does not exist.';
    return;
  }

  const perspective = perspectives[index];
  const markdownUrl = new URL(`${perspective.slug}.md`, new URL('perspectives/', document.baseURI));

  let markdown;
  try {
    const response = await fetch(markdownUrl);
    if (!response.ok) {
      throw new Error(`Markdown request failed with ${response.status}.`);
    }
    markdown = await response.text();
  } catch (error) {
    console.error(`Unable to load perspective "${perspective.slug}".`, error);
    status.textContent = 'This perspective could not be loaded. Please try again later.';
    return;
  }

  if (
    !window.marked ||
    typeof window.marked.parse !== 'function' ||
    !window.DOMPurify ||
    typeof window.DOMPurify.sanitize !== 'function'
  ) {
    console.error('Markdown rendering dependencies are unavailable.');
    status.textContent = 'This perspective could not be rendered.';
    return;
  }

  const title = document.getElementById('perspective-title');
  const summary = document.getElementById('perspective-summary');
  const date = document.getElementById('perspective-date');
  const author = document.getElementById('perspective-author');
  const breadcrumbTitle = document.getElementById('perspective-breadcrumb-title');
  const content = document.getElementById('perspective-content');
  const originalLink = document.getElementById('perspective-original-link');

  title.textContent = perspective.title;
  summary.textContent = perspective.summary;
  date.dateTime = perspective.date;
  date.textContent = formatPerspectiveDate(perspective.date);
  author.textContent = 'Jerlyn Sally';
  breadcrumbTitle.textContent = perspective.title;
  document.title = `${perspective.title} — Jerlyn Sally`;

  if (perspective.originalUrl) {
    originalLink.href = perspective.originalUrl;
    originalLink.hidden = false;
  }

  try {
    const rendered = window.marked.parse(markdown, { gfm: true });
    const sanitized = window.DOMPurify.sanitize(rendered);
    const template = document.createElement('template');
    template.innerHTML = sanitized;
    resolveMarkdownLinks(template.content, markdownUrl);
    content.replaceChildren(template.content);
  } catch (error) {
    console.error(`Unable to render perspective "${perspective.slug}".`, error);
    status.textContent = 'This perspective could not be rendered.';
    return;
  }

  status.hidden = true;
  renderPerspectiveNavigation(index, perspectives, container);
}

function resolveMarkdownLinks(fragment, markdownUrl) {
  fragment.querySelectorAll('a[href], img[src]').forEach((element) => {
    const attribute = element.hasAttribute('href') ? 'href' : 'src';
    const value = element.getAttribute(attribute);
    if (!value) {
      return;
    }

    try {
      const base = value.startsWith('#') ? document.baseURI : markdownUrl;
      const url = new URL(value, base);
      const allowedProtocols = element.tagName === 'IMG'
        ? ['http:', 'https:']
        : ['http:', 'https:', 'mailto:', 'tel:'];
      if (!allowedProtocols.includes(url.protocol)) {
        element.removeAttribute(attribute);
        return;
      }
      element.setAttribute(attribute, url.href);
    } catch (error) {
      element.removeAttribute(attribute);
      console.error('Unable to resolve a Markdown link.', error);
    }
  });
}

function renderPerspectiveNavigation(index, perspectives, container) {
  const navigation = document.getElementById('perspective-navigation');
  const archiveLink = document.createElement('a');
  archiveLink.href = new URL('perspectives.html', document.baseURI).href;
  archiveLink.textContent = 'All perspectives';

  const links = [];
  const previous = perspectives[index + 1];
  const next = perspectives[index - 1];

  if (previous) {
    links.push(createPerspectiveNavigationLink(previous, 'Previous perspective'));
  }
  if (next) {
    links.push(createPerspectiveNavigationLink(next, 'Next perspective'));
  }

  navigation.replaceChildren(archiveLink, ...links);
  container.hidden = false;
}

function createPerspectiveNavigationLink(perspective, label) {
  const link = document.createElement('a');
  link.href = perspectiveHref(perspective.slug);
  link.textContent = `${label}: ${perspective.title}`;
  return link;
}
