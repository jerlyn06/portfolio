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

  const speakingLists = [...document.querySelectorAll('[data-speaking-list]')];
  const featuredSpeaking = document.querySelector('[data-speaking-featured]');
  const speakingCount = document.getElementById('speaking-count');
  const speakingStatus = document.getElementById('speaking-status');

  if (speakingLists.length || featuredSpeaking) {
    if (speakingStatus) {
      speakingStatus.hidden = false;
    }

    loadSpeakingIndex()
      .then(({ featuredId, talks }) => {
        speakingLists.forEach((list) => renderSpeakingList(list, talks));

        if (featuredSpeaking) {
          const featuredTalk = talks.find((talk) => talk.id === featuredId);
          renderFeaturedTalk(featuredSpeaking, featuredTalk);
        }

        if (speakingCount) {
          const confirmedCount = talks.filter((talk) => !talk.provisional).length;
          speakingCount.textContent = confirmedCount
            ? `${confirmedCount} ${
                confirmedCount === 1 ? 'talk' : 'talks'
              } · Newest first`
            : 'No confirmed talks yet';
        }
        if (speakingStatus) {
          speakingStatus.hidden = true;
        }
      })
      .catch((error) => {
        console.error('Unable to load speaking details.', error);
        speakingLists.forEach((list) =>
          showSpeakingMessage(
            list,
            'Speaking details could not be loaded. Please try again later.',
          ),
        );
        if (featuredSpeaking) {
          showSpeakingMessage(
            featuredSpeaking,
            'Speaking details could not be loaded. Please try again later.',
          );
        }
        if (speakingCount) {
          speakingCount.textContent = 'Speaking details could not be loaded.';
        }
        if (speakingStatus) {
          speakingStatus.textContent =
            'Speaking details could not be loaded. Please try again later.';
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
      id: 'scaling-technical-systems',
      label: 'Scaling technical systems',
      labelLines: ['Scaling technical', 'systems'],
      size: 'domain',
      x: 245,
      y: 170,
      labelX: 245,
      labelY: 222,
      labelAnchor: 'middle',
      description: 'Scaling technical systems through cloud-native architecture, infrastructure modernisation, and engineering automation.',
      companies: ['Speedgaze Technologies', 'Tau Films'],
    },
    {
      id: 'delivery-execution',
      label: 'Delivery execution',
      labelLines: ['Delivery', 'execution'],
      size: 'domain',
      x: 1055,
      y: 170,
      labelX: 1055,
      labelY: 222,
      labelAnchor: 'middle',
      description: 'Executing complex technical initiatives from kick-off through deployment, including recovery of at-risk work and coordination across teams.',
      companies: ['FPBlock', 'Charcoalblue'],
    },
    {
      id: 'technical-governance',
      label: 'Technical governance',
      labelLines: ['Technical', 'governance'],
      size: 'domain',
      x: 245,
      y: 690,
      labelX: 245,
      labelY: 742,
      labelAnchor: 'middle',
      description: 'Establishing responsible engineering practices, delivery metrics, security controls, and portfolio-level risk visibility.',
      companies: ['FPBlock', 'Speedgaze Technologies', 'Charcoalblue', 'Phantom Digital Effects'],
    },
    {
      id: 'technical-operations-management',
      label: 'Technical operations management',
      labelLines: ['Technical operations', 'management'],
      size: 'domain',
      x: 1055,
      y: 690,
      labelX: 1055,
      labelY: 742,
      labelAnchor: 'middle',
      description: 'Managing the technology, services, vendors, and operational workflows that support reliable production and delivery.',
      companies: ['Speedgaze Technologies', 'Phantom Digital Effects', 'Charcoalblue'],
    },
    {
      id: 'distributed-orchestration',
      label: 'Distributed compute orchestration',
      labelLines: ['Distributed compute', 'orchestration'],
      size: 'small',
      x: 465,
      y: 78,
      labelX: 465,
      labelY: 35,
      labelAnchor: 'middle',
      description: 'Architected an event-driven orchestration engine to manage distributed computing workflows within a cloud-native SaaS platform.',
      primaryDomain: 'scaling-technical-systems',
      companies: ['Speedgaze Technologies'],
    },
    {
      id: 'cloud-migration',
      label: 'Cloud infrastructure migration',
      labelLines: ['Cloud infrastructure', 'migration'],
      size: 'small',
      x: 82,
      y: 285,
      labelX: 110,
      labelY: 280,
      labelAnchor: 'start',
      description: 'Migrated core services and engineering workflows from on-premises infrastructure to AWS.',
      primaryDomain: 'scaling-technical-systems',
      companies: ['Speedgaze Technologies'],
    },
    {
      id: 'cicd-pipelines',
      label: 'CI/CD automation',
      labelLines: ['CI/CD automation'],
      size: 'small',
      x: 650,
      y: 295,
      labelX: 650,
      labelY: 333,
      labelAnchor: 'middle',
      description: 'Built deployment pipelines using GitHub Actions and Docker to reduce manual deployment overhead.',
      primaryDomain: 'technical-operations-management',
      companies: ['Speedgaze Technologies'],
    },
    {
      id: 'infrastructure-cost-optimisation',
      label: 'Infrastructure cost optimisation',
      labelLines: ['Infrastructure cost', 'optimisation'],
      size: 'small',
      x: 400,
      y: 340,
      labelX: 400,
      labelY: 380,
      labelAnchor: 'middle',
      description: 'Achieved a 40% reduction in monthly infrastructure costs through cloud migration.',
      primaryDomain: 'scaling-technical-systems',
      companies: ['Speedgaze Technologies'],
    },
    {
      id: 'real-time-systems-integration',
      label: 'Real-time systems integration',
      labelLines: ['Real-time systems', 'integration'],
      size: 'small',
      x: 830,
      y: 78,
      labelX: 830,
      labelY: 35,
      labelAnchor: 'middle',
      description: 'Developed a real-time animation transfer integration within Unreal Engine to reduce rendering bottlenecks and accelerate creative revision cycles.',
      primaryDomain: 'scaling-technical-systems',
      companies: ['Tau Films'],
    },
    {
      id: 'at-risk-project-recovery',
      label: 'At-risk project recovery',
      labelLines: ['At-risk project', 'recovery'],
      size: 'medium',
      x: 910,
      y: 285,
      labelX: 910,
      labelY: 325,
      labelAnchor: 'middle',
      description: 'Assumed ownership of a high-profile project midway through execution, stabilising engineering delivery and enabling completion within the project timeline.',
      primaryDomain: 'delivery-execution',
      companies: ['FPBlock'],
    },
    {
      id: 'real-world-asset-tokenisation',
      label: 'Real-world asset tokenisation',
      labelLines: ['Real-world asset', 'tokenisation'],
      size: 'small',
      x: 1210,
      y: 285,
      labelX: 1182,
      labelY: 280,
      labelAnchor: 'end',
      description: 'Led program delivery of an Ethereum-based asset tokenisation platform.',
      primaryDomain: 'delivery-execution',
      companies: ['FPBlock'],
    },
    {
      id: 'immersive-experience-delivery',
      label: 'Immersive experience delivery',
      labelLines: ['Immersive experience', 'delivery'],
      size: 'medium',
      x: 1060,
      y: 430,
      labelX: 1060,
      labelY: 470,
      labelAnchor: 'middle',
      description: 'Ongoing responsibility: coordinating the delivery of software, digital content, and media systems for immersive experiences across APAC.',
      primaryDomain: 'delivery-execution',
      companies: ['Charcoalblue'],
    },
    {
      id: 'cross-functional-dependency-management',
      label: 'Cross-functional dependency management',
      labelLines: ['Cross-functional dependency', 'management'],
      size: 'medium',
      x: 690,
      y: 540,
      labelX: 690,
      labelY: 580,
      labelAnchor: 'middle',
      description: 'Coordinated technical and non-technical stakeholders across seven time zones to deliver complex technical initiatives.',
      primaryDomain: 'delivery-execution',
      companies: ['FPBlock'],
    },
    {
      id: 'responsible-ai-assisted-sdlc',
      label: 'Responsible AI-assisted SDLC',
      labelLines: ['Responsible AI-assisted', 'SDLC'],
      size: 'small',
      x: 430,
      y: 805,
      labelX: 430,
      labelY: 850,
      labelAnchor: 'middle',
      description: 'Developed and piloted governance processes for responsible AI-assisted software development.',
      primaryDomain: 'technical-governance',
      companies: ['FPBlock'],
    },
    {
      id: 'engineering-delivery-metrics',
      label: 'Engineering delivery metrics',
      labelLines: ['Engineering delivery', 'metrics'],
      size: 'medium',
      x: 790,
      y: 790,
      labelX: 790,
      labelY: 830,
      labelAnchor: 'middle',
      description: 'Established Agile delivery processes that improved team velocity by 55%, and implemented automation to improve engineering process visibility.',
      primaryDomain: 'technical-governance',
      companies: ['Speedgaze Technologies', 'FPBlock'],
    },
    {
      id: 'portfolio-risk-management',
      label: 'Portfolio risk management',
      labelLines: ['Portfolio risk', 'management'],
      size: 'medium',
      x: 75,
      y: 535,
      labelX: 105,
      labelY: 530,
      labelAnchor: 'start',
      description: 'Ongoing responsibility: identifying portfolio-level delivery risks and contributing to the standardisation of partner delivery management.',
      primaryDomain: 'technical-governance',
      companies: ['Charcoalblue'],
    },
    {
      id: 'security-and-compliance',
      label: 'Security and compliance',
      labelLines: ['Security and', 'compliance'],
      size: 'small',
      x: 440,
      y: 540,
      labelX: 440,
      labelY: 580,
      labelAnchor: 'middle',
      description: 'Architected and implemented studio-wide compliance and cloud security workflows aligned with Netflix partnership requirements.',
      primaryDomain: 'technical-governance',
      companies: ['Phantom Digital Effects'],
    },
    {
      id: 'business-continuity',
      label: 'Business continuity',
      labelLines: ['Business continuity'],
      size: 'medium',
      x: 855,
      y: 500,
      labelX: 855,
      labelY: 540,
      labelAnchor: 'middle',
      description: 'Coordinated the transition of 180+ employees to secure cloud-based remote operations without disrupting production continuity.',
      primaryDomain: 'technical-operations-management',
      companies: ['Phantom Digital Effects'],
    },
    {
      id: 'it-service-management',
      label: 'IT service management',
      labelLines: ['IT service', 'management'],
      size: 'small',
      x: 930,
      y: 815,
      labelX: 960,
      labelY: 850,
      labelAnchor: 'start',
      description: 'Established IT governance processes, ticketing SLAs, and operational metrics, reducing inbound requests by 73%.',
      primaryDomain: 'technical-operations-management',
      companies: ['Phantom Digital Effects'],
    },
    {
      id: 'production-workflow-automation',
      label: 'Production workflow automation',
      labelLines: ['Production workflow', 'automation'],
      size: 'small',
      x: 560,
      y: 700,
      labelX: 560,
      labelY: 740,
      labelAnchor: 'middle',
      description: 'Led the architecture and development of an internal platform to automate production workflows.',
      primaryDomain: 'technical-operations-management',
      companies: ['Phantom Digital Effects'],
    },
    {
      id: 'technical-vendor-management',
      label: 'Technical vendor management',
      labelLines: ['Technical vendor', 'management'],
      size: 'small',
      x: 1215,
      y: 810,
      labelX: 1185,
      labelY: 805,
      labelAnchor: 'end',
      description: 'Ongoing responsibility: managing technical vendor procurement, qualification, and cross-functional delivery.',
      primaryDomain: 'technical-operations-management',
      companies: ['Charcoalblue'],
    },
  ],
  relationships: [
    ['scaling-technical-systems', 'distributed-orchestration'],
    ['scaling-technical-systems', 'cloud-migration'],
    ['scaling-technical-systems', 'infrastructure-cost-optimisation'],
    ['scaling-technical-systems', 'real-time-systems-integration'],
    ['scaling-technical-systems', 'cicd-pipelines'],
    ['scaling-technical-systems', 'business-continuity'],
    ['scaling-technical-systems', 'production-workflow-automation'],
    ['delivery-execution', 'at-risk-project-recovery'],
    ['delivery-execution', 'real-world-asset-tokenisation'],
    ['delivery-execution', 'immersive-experience-delivery'],
    ['delivery-execution', 'cross-functional-dependency-management'],
    ['delivery-execution', 'engineering-delivery-metrics'],
    ['delivery-execution', 'portfolio-risk-management'],
    ['delivery-execution', 'responsible-ai-assisted-sdlc'],
    ['delivery-execution', 'technical-vendor-management'],
    ['technical-governance', 'responsible-ai-assisted-sdlc'],
    ['technical-governance', 'engineering-delivery-metrics'],
    ['technical-governance', 'portfolio-risk-management'],
    ['technical-governance', 'security-and-compliance'],
    ['technical-governance', 'cicd-pipelines'],
    ['technical-governance', 'cross-functional-dependency-management'],
    ['technical-operations-management', 'business-continuity'],
    ['technical-operations-management', 'it-service-management'],
    ['technical-operations-management', 'cicd-pipelines'],
    ['technical-operations-management', 'production-workflow-automation'],
    ['technical-operations-management', 'security-and-compliance'],
    ['technical-operations-management', 'technical-vendor-management'],
    ['technical-operations-management', 'cloud-migration'],
    ['technical-operations-management', 'infrastructure-cost-optimisation'],
    ['delivery-execution', 'real-time-systems-integration'],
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
  const details = document.querySelector('.problem-graph__details');
  const detailsTitle = document.querySelector('.problem-graph__details-title');
  const detailsCopy = document.querySelector('.problem-graph__details-copy');
  const detailsExperience = document.querySelector('.problem-graph__details-experience');
  const detailsClose = document.querySelector('.problem-graph__details-close');
  const siteHeader = document.querySelector('.wrap > header');
  const desktopGraph = window.matchMedia('(min-width: 901px)');
  const nodesById = new Map(problemGraphData.nodes.map((node) => [node.id, node]));
  const relatedById = new Map(problemGraphData.nodes.map((node) => [node.id, []]));
  const nodeElements = new Map();
  const inlineDetailsById = new Map();
  const connectedEdges = new Map();
  const mobileDomainLists = new Map();
  let selectedNodeId = null;
  let positionFrame = 0;

  problemGraphData.nodes.forEach((node) => {
    if (!Array.isArray(node.companies)) {
      throw new Error(`Missing company associations for problem graph node: ${node.id}.`);
    }

    if (node.size !== 'domain') {
      const primaryDomain = nodesById.get(node.primaryDomain);
      if (!primaryDomain || primaryDomain.size !== 'domain') {
        throw new Error(`Unknown primary domain for problem graph node: ${node.id}.`);
      }
    }
  });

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

  function positionDetails() {
    if (!selectedNodeId || details.hidden || !desktopGraph.matches) {
      return;
    }

    const selectedElement = nodeElements.get(selectedNodeId)?.[0];
    if (!selectedElement || !selectedElement.getClientRects().length) {
      return;
    }

    const anchor = selectedElement.getBoundingClientRect();
    const headerRect = siteHeader.getBoundingClientRect();
    const scaleX = siteHeader.offsetWidth
      ? headerRect.width / siteHeader.offsetWidth
      : 1;
    const scaleY = siteHeader.offsetHeight
      ? headerRect.height / siteHeader.offsetHeight
      : 1;
    const gutter = 16;
    const gap = 12;
    const topLimit = Math.max(gutter, headerRect.bottom + gap);
    const bottomLimit = Math.max(topLimit, window.innerHeight - gutter);
    details.style.maxHeight = `${(bottomLimit - topLimit) / scaleY}px`;
    details.style.left = `${gutter / scaleX}px`;
    details.style.top = `${topLimit / scaleY}px`;
    details.style.visibility = 'hidden';
    const popover = details.getBoundingClientRect();
    details.style.visibility = '';

    const maxLeft = Math.max(gutter, window.innerWidth - popover.width - gutter);
    const maxTop = Math.max(topLimit, bottomLimit - popover.height);
    const clamp = (value, minimum, maximum) =>
      Math.min(Math.max(value, minimum), maximum);
    const centeredTop = anchor.top + (anchor.height - popover.height) / 2;
    const centeredLeft = anchor.left + (anchor.width - popover.width) / 2;
    const horizontalPositions = [
      centeredLeft,
      anchor.left,
      anchor.right - popover.width,
    ];
    const verticalPositions = [
      centeredTop,
      anchor.top,
      anchor.bottom - popover.height,
    ];
    const candidates = [
      ...verticalPositions.map((top) => ({
        left: anchor.right + gap,
        top,
      })),
      ...verticalPositions.map((top) => ({
        left: anchor.left - popover.width - gap,
        top,
      })),
      ...horizontalPositions.map((left) => ({
        left,
        top: anchor.bottom + gap,
      })),
      ...horizontalPositions.map((left) => ({
        left,
        top: anchor.top - popover.height - gap,
      })),
    ].map(({ left, top }) => ({
      left: clamp(left, gutter, maxLeft),
      top: clamp(top, topLimit, maxTop),
    }));

    const nodeRects = [...svgNodes.querySelectorAll('.problem-graph__node')]
      .map((element) => ({
        id: element.dataset.nodeId,
        rect: element.getBoundingClientRect(),
        circle: element.querySelector('circle').getBoundingClientRect(),
      }));
    const closeControl = detailsClose.getBoundingClientRect();
    const closeOffset = {
      left: closeControl.left - popover.left,
      right: closeControl.right - popover.left,
      top: closeControl.top - popover.top,
      bottom: closeControl.bottom - popover.top,
    };
    const connectedIds = new Set([
      selectedNodeId,
      ...relatedById.get(selectedNodeId),
    ]);
    const score = ({ left, top }) => {
      const right = left + popover.width;
      const bottom = top + popover.height;
      return nodeRects.reduce((total, { id, rect, circle }) => {
        const overlapWidth = Math.max(
          0,
          Math.min(right, rect.right) - Math.max(left, rect.left),
        );
        const overlapHeight = Math.max(
          0,
          Math.min(bottom, rect.bottom) - Math.max(top, rect.top),
        );
        const closeOverlapWidth = Math.max(
          0,
          Math.min(left + closeOffset.right, circle.right) -
            Math.max(left + closeOffset.left, circle.left),
        );
        const closeOverlapHeight = Math.max(
          0,
          Math.min(top + closeOffset.bottom, circle.bottom) -
            Math.max(top + closeOffset.top, circle.top),
        );
        const weight =
          id === selectedNodeId ? 1_000_000 : connectedIds.has(id) ? 8 : 1;
        return (
          total +
          overlapWidth * overlapHeight * weight +
          closeOverlapWidth * closeOverlapHeight * 100
        );
      }, 0);
    };
    const position = candidates
      .map((candidate) => ({ ...candidate, score: score(candidate) }))
      .reduce((best, candidate) =>
        candidate.score < best.score ? candidate : best,
    );
    details.style.left = `${position.left / scaleX}px`;
    details.style.top = `${position.top / scaleY}px`;
  }

  function scheduleDetailsPosition() {
    if (positionFrame) {
      return;
    }
    positionFrame = window.requestAnimationFrame(() => {
      positionFrame = 0;
      positionDetails();
    });
  }

  function syncDetailsPosition() {
    details.hidden = !selectedNodeId || !desktopGraph.matches;
    if (!details.hidden) {
      positionDetails();
    }
  }

  function clearSelection(restoreFocus = false) {
    if (!selectedNodeId) {
      return;
    }

    const clearedNodeId = selectedNodeId;
    selectedNodeId = null;
    graph.classList.remove('has-selection');
    nodeElements.forEach((elements, id) => {
      elements.forEach((element) => {
        if (
          element.namespaceURI !== svgNamespace &&
          nodesById.get(id).size === 'domain'
        ) {
          element.removeAttribute('aria-pressed');
        } else {
          element.setAttribute('aria-pressed', 'false');
        }
        element.setAttribute(
          'tabindex',
          String(id === problemGraphData.nodes[0].id ? 0 : -1),
        );
        element.classList.remove('is-selected', 'is-connected');
      });
    });
    connectedEdges.forEach((line) => line.classList.remove('is-connected'));
    inlineDetailsById.forEach((inlineDetails) => {
      inlineDetails.container.hidden = true;
      inlineDetails.container.parentElement.classList.remove('has-details');
    });
    details.hidden = true;

    if (restoreFocus) {
      const representations = nodeElements.get(clearedNodeId);
      representations[desktopGraph.matches ? 0 : 1].focus();
    }
  }

  function selectNode(nodeId) {
    const selected = nodesById.get(nodeId);
    if (!selected) {
      throw new Error(`Unknown problem graph node: ${nodeId}.`);
    }
    selectedNodeId = nodeId;
    const relatedIds = relatedById.get(nodeId);
    const connectedIds = new Set([nodeId, ...relatedIds]);
    graph.classList.add('has-selection');

    nodeElements.forEach((elements, id) => {
      const selectedNode = id === nodeId;
      elements.forEach((element) => {
        if (
          element.namespaceURI !== svgNamespace &&
          nodesById.get(id).size === 'domain'
        ) {
          element.removeAttribute('aria-pressed');
        } else {
          element.setAttribute('aria-pressed', String(selectedNode));
        }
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
    detailsExperience.hidden = selected.companies.length === 0;
    detailsExperience.replaceChildren();
    if (selected.companies.length) {
      const heading = document.createElement('strong');
      heading.textContent = 'Experience at: ';
      detailsExperience.append(heading, selected.companies.join(', '));
    }

    inlineDetailsById.forEach((inlineDetails, id) => {
      const isSelected = id === nodeId;
      inlineDetails.container.hidden = !isSelected;
      inlineDetails.container.parentElement.classList.toggle('has-details', isSelected);
    });

    const inlineDetails = inlineDetailsById.get(nodeId);
    inlineDetails.copy.textContent = selected.description;
    inlineDetails.experience.hidden = selected.companies.length === 0;
    inlineDetails.experience.replaceChildren();
    if (selected.companies.length) {
      const heading = document.createElement('strong');
      heading.textContent = 'Experience at: ';
      inlineDetails.experience.append(heading, selected.companies.join(', '));
    }
    syncDetailsPosition();
  }

  detailsClose.addEventListener('click', () => clearSelection(true));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && selectedNodeId && !details.hidden) {
      event.preventDefault();
      clearSelection(true);
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (!selectedNodeId || details.hidden || !(event.target instanceof Element)) {
      return;
    }
    if (details.contains(event.target)) {
      if (event.target.closest('.problem-graph__details-close')) {
        return;
      }

      const currentVisibility = details.style.visibility;
      details.style.visibility = 'hidden';
      const underlyingNode = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest('.problem-graph__node');
      details.style.visibility = currentVisibility;
      if (underlyingNode) {
        event.preventDefault();
        selectNode(underlyingNode.dataset.nodeId);
      }
      return;
    }
    if (event.target.closest('.problem-graph__node')) {
      return;
    }
    clearSelection();
  });
  window.addEventListener('resize', syncDetailsPosition);
  window.addEventListener('scroll', scheduleDetailsPosition, { passive: true });

  function toggleDomain(node, element) {
    const children = mobileDomainLists.get(node.id);
    const expanded = element.getAttribute('aria-expanded') === 'true';
    element.setAttribute('aria-expanded', String(!expanded));
    children.hidden = expanded;
    selectNode(node.id);
  }

  function createNodeButton(node, isSvg) {
    const className = `problem-graph__node problem-graph__node--${node.size}`;
    let element;

    if (isSvg) {
      element = document.createElementNS(svgNamespace, 'g');
      element.setAttribute('class', className);
      element.setAttribute('transform', `translate(${node.x} ${node.y})`);

      const circle = document.createElementNS(svgNamespace, 'circle');
      const radius = node.size === 'domain' ? 36 : node.size === 'medium' ? 23 : 17;
      circle.setAttribute('r', String(radius));
      element.append(circle);

      const label = document.createElementNS(svgNamespace, 'text');
      label.setAttribute('x', String(node.labelX - node.x));
      label.setAttribute('y', String(node.labelY - node.y));
      label.setAttribute('text-anchor', node.labelAnchor);
      node.labelLines.forEach((line, index) => {
        const labelLine = document.createElementNS(svgNamespace, 'tspan');
        labelLine.setAttribute('x', String(node.labelX - node.x));
        if (index > 0) {
          labelLine.setAttribute('dy', '1.1em');
        }
        labelLine.textContent = line;
        label.append(labelLine);
      });
      element.append(label);
    } else {
      const item = document.createElement('li');
      element = document.createElement('button');
      element.type = 'button';
      element.className = `problem-graph__list-button problem-graph__list-button--${node.size === 'domain' ? 'domain' : 'secondary'}`;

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
      const inlineExperience = document.createElement('p');
      inlineExperience.className = 'problem-graph__list-experience';
      inlineDetails.append(inlineCopy, inlineExperience);
      element.append(marker, document.createTextNode(node.label));
      item.append(element, inlineDetails);
      inlineDetailsById.set(node.id, {
        container: inlineDetails,
        copy: inlineCopy,
        experience: inlineExperience,
      });
      if (node.size === 'domain') {
        const children = document.createElement('ul');
        children.id = `problem-graph-${node.id}-children`;
        children.className = 'problem-graph__children';
        children.setAttribute('aria-label', `${node.label} problems`);
        children.hidden = true;
        element.setAttribute('aria-expanded', 'false');
        element.setAttribute('aria-controls', children.id);
        item.append(children);
        list.append(item);
        mobileDomainLists.set(node.id, children);
      } else {
        const children = mobileDomainLists.get(node.primaryDomain);
        if (!children) {
          throw new Error(`Primary domain must precede its problem graph nodes: ${node.id}.`);
        }
        children.append(item);
      }
    }

    if (isSvg) {
      element.setAttribute('role', 'button');
    }
    element.setAttribute('aria-label', `${node.label}, ${node.size === 'domain' ? 'problem domain' : node.size === 'medium' ? 'problem' : 'technical intervention'}`);
    if (isSvg || node.size !== 'domain') {
      element.setAttribute('aria-pressed', 'false');
    }
    element.setAttribute('tabindex', node.id === problemGraphData.nodes[0].id ? '0' : '-1');
    element.dataset.nodeId = node.id;
    element.addEventListener('click', () => {
      if (!isSvg && node.size === 'domain') {
        toggleDomain(node, element);
      } else {
        selectNode(node.id);
      }
    });
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (!isSvg && node.size === 'domain') {
          toggleDomain(node, element);
        } else {
          selectNode(node.id);
        }
        return;
      }

      const isSvgNode = element.namespaceURI === svgNamespace;
      const navigableNodes = isSvgNode
        ? problemGraphData.nodes
        : [...list.querySelectorAll('button[data-node-id]')]
          .filter((button) => button.getClientRects().length)
          .map((button) => nodesById.get(button.dataset.nodeId));
      const currentIndex = navigableNodes.findIndex(({ id }) => id === node.id);
      let nextIndex;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % navigableNodes.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (currentIndex - 1 + navigableNodes.length) % navigableNodes.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = navigableNodes.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      const nextNode = navigableNodes[nextIndex];
      const matchingRepresentation = isSvgNode ? 0 : 1;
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
const speakingIndexUrl = new URL('speaking/index.json', document.baseURI);
const speakingIdPattern = perspectiveSlugPattern;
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

async function loadSpeakingIndex() {
  const response = await fetch(speakingIndexUrl);
  if (!response.ok) {
    throw new Error(`Speaking index request failed with ${response.status}.`);
  }

  const data = await response.json();
  if (
    !data ||
    !Array.isArray(data.talks) ||
    typeof data.featured_id !== 'string' ||
    !speakingIdPattern.test(data.featured_id)
  ) {
    throw new Error('Speaking index contains invalid metadata.');
  }

  const ids = new Set();
  const talks = data.talks.map((entry) => {
    if (
      !entry ||
      typeof entry.id !== 'string' ||
      !speakingIdPattern.test(entry.id) ||
      typeof entry.title !== 'string' ||
      !entry.title.trim() ||
      typeof entry.event !== 'string' ||
      !entry.event.trim() ||
      typeof entry.date !== 'string' ||
      (entry.date !== '' &&
        !/^\d{4}$/.test(entry.date) &&
        !isIsoDate(entry.date)) ||
      (typeof entry.description !== 'string' &&
        !Array.isArray(entry.description)) ||
      (typeof entry.description === 'string' && !entry.description.trim()) ||
      (Array.isArray(entry.description) &&
        (!entry.description.length ||
          entry.description.some(
            (paragraph) => typeof paragraph !== 'string' || !paragraph.trim(),
          ))) ||
      (entry.subtitle !== undefined && typeof entry.subtitle !== 'string') ||
      (entry.summary !== undefined && typeof entry.summary !== 'string') ||
      (entry.featured_metadata !== undefined &&
        typeof entry.featured_metadata !== 'string') ||
      (entry.topics !== undefined &&
        (!Array.isArray(entry.topics) ||
          entry.topics.some(
            (topic) => typeof topic !== 'string' || !topic.trim(),
          ))) ||
      (entry.resources !== undefined && !Array.isArray(entry.resources)) ||
      (entry.contact_text !== undefined &&
        typeof entry.contact_text !== 'string') ||
      (entry.contact_url !== undefined &&
        typeof entry.contact_url !== 'string') ||
      (entry.provisional !== undefined &&
        typeof entry.provisional !== 'boolean')
    ) {
      throw new Error('Speaking index contains invalid talk metadata.');
    }

    if (ids.has(entry.id)) {
      throw new Error(`Duplicate speaking ID: ${entry.id}.`);
    }
    ids.add(entry.id);

    const description = Array.isArray(entry.description)
      ? entry.description
      : [entry.description];
    const resources = (entry.resources || []).map((resource) => {
      if (
        !resource ||
        typeof resource.label !== 'string' ||
        !resource.label.trim() ||
        typeof resource.url !== 'string' ||
        (resource.download !== undefined &&
          typeof resource.download !== 'string')
      ) {
        throw new Error(`Invalid speaking resource for ${entry.id}.`);
      }

      return {
        label: resource.label,
        url: normalizeSpeakingUrl(resource.url, entry.id, 'resource URL'),
        download: resource.download || null,
      };
    });

    const recordingUrl = normalizeSpeakingUrl(
      entry.recording_url,
      entry.id,
      'recording URL',
    );
    const slidesUrl = normalizeSpeakingUrl(
      entry.slides_url,
      entry.id,
      'slides URL',
    );
    if (recordingUrl) {
      resources.push({ label: 'Watch recording', url: recordingUrl, download: null });
    }
    if (slidesUrl) {
      resources.push({ label: 'View slides', url: slidesUrl, download: null });
    }

    return {
      id: entry.id,
      title: entry.title,
      subtitle: entry.subtitle || '',
      event: entry.event,
      date: entry.date,
      featuredMetadata: entry.featured_metadata || '',
      summary: entry.summary || description[0],
      description,
      topics: entry.topics || [],
      resources,
      contactText: entry.contact_text || '',
      contactUrl: normalizeSpeakingContactUrl(entry.contact_url, entry.id),
      provisional: entry.provisional === true,
    };
  });

  if (!ids.has(data.featured_id)) {
    throw new Error('Featured speaking ID does not match a talk.');
  }

  talks.sort((first, second) => second.date.localeCompare(first.date));
  return { featuredId: data.featured_id, talks };
}

function normalizeSpeakingUrl(value, id, label) {
  if (value === undefined || value === null || value === '') {
    return null;
  }
  if (typeof value !== 'string') {
    throw new Error(`Invalid ${label} for ${id}.`);
  }

  let url;
  try {
    url = new URL(value, document.baseURI);
  } catch {
    throw new Error(`Invalid ${label} for ${id}.`);
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error(`Invalid ${label} for ${id}.`);
  }
  return url.href;
}

function normalizeSpeakingContactUrl(value, id) {
  if (value === undefined || value === null || value === '') {
    return null;
  }
  if (typeof value !== 'string') {
    throw new Error(`Invalid contact URL for ${id}.`);
  }

  let url;
  try {
    url = new URL(value, document.baseURI);
  } catch {
    throw new Error(`Invalid contact URL for ${id}.`);
  }

  if (url.protocol !== 'mailto:') {
    throw new Error(`Invalid contact URL for ${id}.`);
  }
  return url.href;
}

function renderSpeakingList(container, talks) {
  if (!talks.length) {
    showSpeakingMessage(container, 'No talks have been added yet.');
    return;
  }

  const fragment = document.createDocumentFragment();
  talks.forEach((talk) => {
    const article = document.createElement('article');
    article.className = 'article speaking-entry';
    article.id = talk.id;

    const date = talk.date
      ? document.createElement('time')
      : document.createElement('span');
    date.className = 'date';
    if (talk.date) {
      date.dateTime = talk.date;
      date.textContent = formatSpeakingDate(talk.date);
    } else {
      date.textContent = 'Date pending';
    }

    const details = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = talk.title;
    if (talk.subtitle) {
      const subtitle = document.createElement('p');
      subtitle.className = 'speaking-entry__subtitle';
      subtitle.textContent = talk.subtitle;
      details.append(title, subtitle);
    } else {
      details.append(title);
    }
    const event = document.createElement('p');
    event.className = 'speaking-entry__event';
    event.textContent = talk.event;
    details.append(event);
    talk.description.forEach((paragraph) => {
      const description = document.createElement('p');
      description.className = 'speaking-entry__description';
      description.textContent = paragraph;
      details.append(description);
    });

    if (talk.topics.length) {
      const topicsLabel = document.createElement('h4');
      topicsLabel.className = 'speaking-entry__topics-label';
      topicsLabel.textContent = 'Topics covered';
      const topics = document.createElement('ul');
      topics.className = 'speaking-entry__topics';
      talk.topics.forEach((topic) => {
        const item = document.createElement('li');
        item.textContent = topic;
        topics.append(item);
      });
      details.append(topicsLabel, topics);
    }

    if (talk.provisional) {
      const provisional = document.createElement('p');
      provisional.className = 'placeholder';
      provisional.textContent = 'Provisional placeholder';
      details.append(provisional);
    }

    const links = createSpeakingLinks(talk);
    if (links) {
      details.append(links);
    }

    if (talk.contactText && talk.contactUrl) {
      const contact = document.createElement('p');
      contact.className = 'speaking-entry__contact';
      const link = document.createElement('a');
      link.href = talk.contactUrl;
      link.textContent = talk.contactText;
      contact.append(link);
      details.append(contact);
    }

    article.append(date, details);
    fragment.append(article);
  });
  container.replaceChildren(fragment);
}

function renderFeaturedTalk(container, talk) {
  const article = document.createElement('article');
  article.className = 'speaking-featured__content';

  const label = document.createElement('p');
  label.className = 'speaking-featured__metadata';
  label.textContent =
    talk.featuredMetadata ||
    (talk.provisional ? 'Featured talk · provisional' : 'Featured talk');
  const title = document.createElement('h3');
  title.textContent = talk.title;
  const description = document.createElement('p');
  description.textContent = talk.summary;
  const link = document.createElement('a');
  link.href = `speaking.html#${talk.id}`;
  link.textContent = 'View talk →';
  article.append(title, label, description, link);
  container.replaceChildren(article);
}

function createSpeakingLinks(talk) {
  const links = document.createElement('div');
  links.className = 'speaking-entry__links';
  talk.resources.forEach((resource) =>
    links.append(createSpeakingResourceLink(resource)),
  );
  return links.childElementCount ? links : null;
}

function createSpeakingResourceLink(resource) {
  const link = document.createElement('a');
  link.href = resource.url;
  link.textContent = resource.label;
  if (resource.download) {
    link.download = resource.download;
  }
  if (new URL(resource.url).origin !== window.location.origin) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  return link;
}

function formatSpeakingDate(value) {
  return /^\d{4}$/.test(value) ? value : formatPerspectiveDate(value);
}

function showSpeakingMessage(container, message) {
  const status = document.createElement('p');
  status.className = 'perspectives-status';
  status.setAttribute('role', 'status');
  status.textContent = message;
  container.replaceChildren(status);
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
