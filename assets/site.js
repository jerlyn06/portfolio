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

  initializeProblemGraph();
});

const problemGraphData = {
  nodes: [
    {
      id: 'systems-architecture',
      label: 'Systems architecture',
      size: 'domain',
      x: 250,
      y: 155,
      labelX: 250,
      labelY: 203,
      labelAnchor: 'middle',
      description: 'A provisional domain grouping topics related to system structure, boundaries, and integration.',
    },
    {
      id: 'delivery-governance',
      label: 'Delivery governance',
      size: 'domain',
      x: 745,
      y: 155,
      labelX: 745,
      labelY: 203,
      labelAnchor: 'middle',
      description: 'A provisional domain grouping topics related to oversight, delivery risk, and external dependencies.',
    },
    {
      id: 'operational-scale',
      label: 'Operational scale',
      size: 'domain',
      x: 690,
      y: 385,
      labelX: 690,
      labelY: 434,
      labelAnchor: 'middle',
      description: 'A provisional domain grouping topics related to workflow, platform scale, and engineering operations.',
    },
    {
      id: 'delivery-recovery',
      label: 'Delivery recovery',
      size: 'domain',
      x: 310,
      y: 385,
      labelX: 310,
      labelY: 434,
      labelAnchor: 'middle',
      description: 'A provisional domain grouping topics related to delivery visibility, remediation, and operational resilience.',
    },
    {
      id: 'distributed-orchestration',
      label: 'Distributed orchestration',
      size: 'medium',
      x: 430,
      y: 70,
      labelX: 430,
      labelY: 38,
      labelAnchor: 'middle',
      description: 'A provisional topic connected to systems architecture and operational scale.',
    },
    {
      id: 'cloud-migration',
      label: 'Cloud migration',
      size: 'small',
      x: 90,
      y: 250,
      labelX: 120,
      labelY: 255,
      labelAnchor: 'start',
      description: 'A provisional topic connected to systems architecture and delivery governance.',
    },
    {
      id: 'cicd-pipelines',
      label: 'CI/CD pipelines',
      size: 'medium',
      x: 490,
      y: 225,
      labelX: 490,
      labelY: 264,
      labelAnchor: 'middle',
      description: 'A provisional topic connected to systems architecture, delivery governance, and operational scale.',
    },
    {
      id: 'rwa-tokenisation',
      label: 'RWA tokenisation',
      size: 'small',
      x: 910,
      y: 260,
      labelX: 910,
      labelY: 292,
      labelAnchor: 'middle',
      description: 'A provisional topic connected to delivery governance and systems architecture.',
    },
    {
      id: 'ai-assisted-sdlc',
      label: 'AI-assisted SDLC',
      size: 'medium',
      x: 475,
      y: 335,
      labelX: 475,
      labelY: 371,
      labelAnchor: 'middle',
      description: 'A provisional topic connected to systems architecture and operational scale.',
    },
    {
      id: 'engineering-visibility',
      label: 'Engineering visibility',
      size: 'medium',
      x: 850,
      y: 455,
      labelX: 835,
      labelY: 495,
      labelAnchor: 'end',
      description: 'A provisional topic connected to delivery governance and delivery recovery.',
    },
    {
      id: 'secure-remote-operations',
      label: 'Secure remote operations',
      size: 'small',
      x: 155,
      y: 350,
      labelX: 155,
      labelY: 320,
      labelAnchor: 'middle',
      description: 'A provisional topic connected to operational scale and delivery recovery.',
    },
    {
      id: 'workflow-automation',
      label: 'Workflow automation',
      size: 'medium',
      x: 535,
      y: 475,
      labelX: 535,
      labelY: 515,
      labelAnchor: 'middle',
      description: 'A provisional topic connected to operational scale and delivery recovery.',
    },
    {
      id: 'real-time-integration',
      label: 'Real-time integration',
      size: 'medium',
      x: 730,
      y: 70,
      labelX: 730,
      labelY: 38,
      labelAnchor: 'middle',
      description: 'A provisional topic connected to systems architecture and operational scale.',
    },
    {
      id: 'portfolio-risk',
      label: 'Portfolio risk',
      size: 'small',
      x: 75,
      y: 465,
      labelX: 75,
      labelY: 505,
      labelAnchor: 'middle',
      description: 'A provisional topic connected to delivery governance and delivery recovery.',
    },
    {
      id: 'vendor-delivery',
      label: 'Vendor delivery',
      size: 'small',
      x: 930,
      y: 385,
      labelX: 900,
      labelY: 389,
      labelAnchor: 'end',
      description: 'A provisional topic connected to delivery governance and delivery recovery.',
    },
  ],
  relationships: [
    ['systems-architecture', 'distributed-orchestration'],
    ['systems-architecture', 'cloud-migration'],
    ['systems-architecture', 'cicd-pipelines'],
    ['systems-architecture', 'rwa-tokenisation'],
    ['systems-architecture', 'ai-assisted-sdlc'],
    ['systems-architecture', 'real-time-integration'],
    ['delivery-governance', 'cloud-migration'],
    ['delivery-governance', 'cicd-pipelines'],
    ['delivery-governance', 'rwa-tokenisation'],
    ['delivery-governance', 'engineering-visibility'],
    ['delivery-governance', 'portfolio-risk'],
    ['delivery-governance', 'vendor-delivery'],
    ['operational-scale', 'distributed-orchestration'],
    ['operational-scale', 'cicd-pipelines'],
    ['operational-scale', 'ai-assisted-sdlc'],
    ['operational-scale', 'secure-remote-operations'],
    ['operational-scale', 'workflow-automation'],
    ['operational-scale', 'real-time-integration'],
    ['delivery-recovery', 'engineering-visibility'],
    ['delivery-recovery', 'secure-remote-operations'],
    ['delivery-recovery', 'workflow-automation'],
    ['delivery-recovery', 'portfolio-risk'],
    ['delivery-recovery', 'vendor-delivery'],
  ],
};

function initializeProblemGraph() {
  const graph = document.querySelector('[data-problem-graph]');
  if (!graph) {
    return;
  }

  const svgNamespace = 'http://www.w3.org/2000/svg';
  const connections = graph.querySelector('.problem-graph__connections');
  const svgNodes = graph.querySelector('.problem-graph__nodes');
  const list = graph.querySelector('.problem-graph__list');
  const detailsTitle = document.querySelector('.problem-graph__details-title');
  const detailsCopy = document.querySelector('.problem-graph__details-copy');
  const detailsRelated = document.querySelector('.problem-graph__details-related');
  const nodesById = new Map(problemGraphData.nodes.map((node) => [node.id, node]));
  const relatedById = new Map(problemGraphData.nodes.map((node) => [node.id, []]));
  const nodeElements = new Map();
  const inlineDetailsById = new Map();
  const connectedEdges = new Map();

  problemGraphData.relationships.forEach(([firstId, secondId]) => {
    const first = nodesById.get(firstId);
    const second = nodesById.get(secondId);
    if (!first || !second) {
      throw new Error(`Unknown node in problem graph relationship: ${firstId}, ${secondId}.`);
    }

    relatedById.get(firstId).push(secondId);
    relatedById.get(secondId).push(firstId);

    const line = document.createElementNS(svgNamespace, 'line');
    line.setAttribute('x1', String(first.x));
    line.setAttribute('y1', String(first.y));
    line.setAttribute('x2', String(second.x));
    line.setAttribute('y2', String(second.y));
    connections.append(line);
    connectedEdges.set(`${firstId}:${secondId}`, line);
  });

  function selectNode(nodeId) {
    const selected = nodesById.get(nodeId);
    const relatedIds = relatedById.get(nodeId);
    const connectedIds = new Set([nodeId, ...relatedIds]);
    graph.classList.add('has-selection');

    nodeElements.forEach((elements, id) => {
      const selectedNode = id === nodeId;
      elements.forEach((element) => {
        element.setAttribute('aria-pressed', String(selectedNode));
        element.setAttribute('tabindex', String(selectedNode ? 0 : -1));
        element.classList.toggle('is-selected', selectedNode);
        element.classList.toggle('is-connected', !selectedNode && connectedIds.has(id));
      });
    });

    connectedEdges.forEach((line, edgeKey) => {
      const [firstId, secondId] = edgeKey.split(':');
      line.classList.toggle(
        'is-connected',
        firstId === nodeId || secondId === nodeId,
      );
    });

    detailsTitle.textContent = selected.label;
    detailsCopy.textContent = selected.description;
    detailsRelated.hidden = relatedIds.length === 0;
    detailsRelated.replaceChildren();
    if (relatedIds.length) {
      const heading = document.createElement('strong');
      heading.textContent = 'Connected topics: ';
      detailsRelated.append(heading);
      detailsRelated.append(
        relatedIds.map((id) => nodesById.get(id).label).join(', '),
      );
    }

    inlineDetailsById.forEach((inlineDetails, id) => {
      const isSelected = id === nodeId;
      inlineDetails.container.hidden = !isSelected;
      inlineDetails.container.parentElement.classList.toggle('has-details', isSelected);
    });

    const inlineDetails = inlineDetailsById.get(nodeId);
    inlineDetails.copy.textContent = selected.description;
    inlineDetails.related.hidden = relatedIds.length === 0;
    inlineDetails.related.replaceChildren();
    if (relatedIds.length) {
      const heading = document.createElement('strong');
      heading.textContent = 'Connected topics: ';
      inlineDetails.related.append(heading);
      inlineDetails.related.append(
        relatedIds.map((id) => nodesById.get(id).label).join(', '),
      );
    }
  }

  function createNodeButton(node, isSvg) {
    const className = `problem-graph__node problem-graph__node--${node.size}`;
    let element;

    if (isSvg) {
      element = document.createElementNS(svgNamespace, 'g');
      element.setAttribute('class', className);
      element.setAttribute('transform', `translate(${node.x} ${node.y})`);

      const circle = document.createElementNS(svgNamespace, 'circle');
      const radius = node.size === 'domain' ? 28 : node.size === 'medium' ? 20 : 15;
      circle.setAttribute('r', String(radius));
      element.append(circle);

      const label = document.createElementNS(svgNamespace, 'text');
      label.setAttribute('x', String(node.labelX - node.x));
      label.setAttribute('y', String(node.labelY - node.y));
      label.setAttribute('text-anchor', node.labelAnchor);
      label.textContent = node.label;
      element.append(label);
    } else {
      const item = document.createElement('li');
      element = document.createElement('button');
      element.type = 'button';
      element.className = 'problem-graph__list-button';

      const marker = document.createElement('span');
      marker.className = `problem-graph__list-marker problem-graph__list-marker--${node.size}`;
      marker.setAttribute('aria-hidden', 'true');
      const inlineDetails = document.createElement('div');
      inlineDetails.className = 'problem-graph__list-details';
      inlineDetails.setAttribute('aria-live', 'polite');
      inlineDetails.setAttribute('aria-atomic', 'true');
      inlineDetails.hidden = true;
      const inlineCopy = document.createElement('p');
      inlineCopy.className = 'problem-graph__list-details-copy';
      const inlineRelated = document.createElement('p');
      inlineRelated.className = 'problem-graph__list-details-related';
      inlineDetails.append(inlineCopy, inlineRelated);
      element.append(marker, document.createTextNode(node.label));
      item.append(element, inlineDetails);
      inlineDetailsById.set(node.id, {
        container: inlineDetails,
        copy: inlineCopy,
        related: inlineRelated,
      });
      list.append(item);
    }

    if (isSvg) {
      element.setAttribute('role', 'button');
    }
    element.setAttribute('aria-label', `${node.label}, ${node.size === 'domain' ? 'problem domain' : 'related topic'}`);
    element.setAttribute('aria-pressed', 'false');
    element.setAttribute('tabindex', node.id === problemGraphData.nodes[0].id ? '0' : '-1');
    element.dataset.nodeId = node.id;
    element.addEventListener('click', () => selectNode(node.id));
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectNode(node.id);
        return;
      }

      const currentIndex = problemGraphData.nodes.findIndex(({ id }) => id === node.id);
      let nextIndex;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % problemGraphData.nodes.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (currentIndex - 1 + problemGraphData.nodes.length) % problemGraphData.nodes.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = problemGraphData.nodes.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      const nextNode = problemGraphData.nodes[nextIndex];
      const matchingRepresentation = element.namespaceURI === svgNamespace ? 0 : 1;
      let nextElement;
      nodeElements.forEach((representations, id) => {
        representations.forEach((nodeElement, representationIndex) => {
          nodeElement.setAttribute('tabindex', String(id === nextNode.id ? 0 : -1));
          if (id === nextNode.id && representationIndex === matchingRepresentation) {
            nextElement = nodeElement;
          }
        });
      });
      nextElement.focus();
    });

    nodeElements.get(node.id).push(element);
    return element;
  }

  problemGraphData.nodes.forEach((node) => {
    nodeElements.set(node.id, []);
    svgNodes.append(createNodeButton(node, true));
    createNodeButton(node, false);
  });
}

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
