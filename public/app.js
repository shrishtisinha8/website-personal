const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  navigation.dataset.open = 'false';
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.dataset.open = String(open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 681px)').addEventListener('change', closeMenu);
document.querySelector('#year').textContent = String(new Date().getFullYear());
const content = window.siteContent || {};
function safeUrl(value, kind) {
  if (!value || typeof value !== 'string') return null;
  try {
    const url = new URL(value, window.location.href);
    if (['resume', 'content'].includes(kind) && url.origin === window.location.origin && ['http:', 'https:', 'file:'].includes(url.protocol)) return url;
    if (url.protocol !== 'https:') return null;
    if (kind === 'calendly' && url.hostname !== 'calendly.com') return null;
    if (kind === 'linkedin' && !['linkedin.com', 'www.linkedin.com'].includes(url.hostname)) return null;
    return url;
  } catch { return null; }
}
function enableLink(id, url, label) {
  const link = document.getElementById(id);
  link.href = url.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.removeAttribute('aria-disabled');
  link.removeAttribute('tabindex');
  link.textContent = label;
}
const calendlyUrl = safeUrl(content.calendlyUrl, 'calendly');
if (calendlyUrl) {
  enableLink('calendly-link', calendlyUrl, 'Book a conversation');
  document.getElementById('booking-note').textContent = 'Choose a time on Calendly. Opens in a new tab.';
}
const resumeUrl = safeUrl(content.resumeUrl, 'resume');
if (resumeUrl) {
  enableLink('resume-link', resumeUrl, 'View my résumé');
  document.getElementById('resume-description').textContent = 'Roles, research and results, with the details behind my work.';
}
const contacts = document.getElementById('contact-links');
function appendContact(label, href, external) {
  const link = document.createElement('a');
  link.textContent = label;
  link.href = href;
  if (external) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  contacts.append(link);
  contacts.hidden = false;
}
if (typeof content.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.email) && !/[?&#]/.test(content.email)) appendContact('Email me', 'mailto:' + content.email, false);
const linkedinUrl = safeUrl(content.linkedinUrl, 'linkedin');
if (linkedinUrl) appendContact('LinkedIn', linkedinUrl.href, true);

// Only local, explicitly supported symbols can be used by editable content.
const interestIconNames = new Set([
  'research', 'chart', 'risk', 'globe', 'leaf', 'strategy', 'briefcase', 'check',
  'project', 'pen', 'music', 'dining', 'graduation', 'award', 'heart', 'spark', 'science'
]);
function createInterestIcon(name) {
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('class', 'interest-symbol');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const use = document.createElementNS(svgNamespace, 'use');
  use.setAttribute('href', '#icon-' + (interestIconNames.has(name) ? name : 'research'));
  svg.append(use);
  return svg;
}
function createIconBadge(name, extraClass) {
  const badge = document.createElement('span');
  badge.className = 'icon-badge' + (extraClass ? ' ' + extraClass : '');
  const names = Array.isArray(name) ? name.filter(icon => interestIconNames.has(icon)).slice(0, 2) : [name];
  if (names.length > 1) badge.classList.add('icon-badge--pair');
  (names.length ? names : ['research']).forEach(icon => badge.append(createInterestIcon(icon)));
  return badge;
}

// Organisation artwork is served locally and kept in its original proportions.
const organisationLogos = {
  'wells-fargo': 'wells-fargo.png',
  'ucl': 'ucl.svg',
  'bits-pilani': 'bits-pilani.png',
  'cdr-fyi': 'cdr-fyi.png',
  'net-zero-tracker': 'net-zero-tracker.svg',
  'max-planck': 'max-planck-evolutionary-biology.png'
};
function createOrganisationMark(name, compact = false) {
  if (!Object.hasOwn(organisationLogos, name)) return null;
  const badge = document.createElement('span');
  badge.className = 'organisation-logo organisation-logo--' + name
    + (compact ? ' organisation-logo--compact' : '');
  badge.setAttribute('aria-hidden', 'true');
  const image = document.createElement('img');
  image.src = 'assets/organisations/' + organisationLogos[name];
  image.alt = '';
  image.width = 120;
  image.height = 60;
  image.loading = 'lazy';
  image.decoding = 'async';
  badge.append(image);
  return badge;
}

// Render editable biography sections as plain text inside readable blocks.
const aboutParagraphs = Array.isArray(content.aboutParagraphs)
  ? content.aboutParagraphs.filter(text => typeof text === 'string' && text.trim()) : [];
const aboutHighlights = Array.isArray(content.aboutHighlights)
  ? content.aboutHighlights.filter(item => item && typeof item.title === 'string' && item.title.trim()
    && ((typeof item.body === 'string' && item.body.trim())
      || (Array.isArray(item.points) && item.points.some(point => point
        && typeof point.label === 'string' && point.label.trim()
        && typeof point.body === 'string' && point.body.trim())))) : [];
const about = document.querySelector('.about-copy');
if (about && (aboutParagraphs.length || aboutHighlights.length)) {
  const exploreLink = about.querySelector('a[href="#interests"]');
  const fragment = document.createDocumentFragment();
  if (aboutParagraphs.length) {
    const intro = document.createElement('div');
    intro.className = 'bio-intro';
    aboutParagraphs.forEach((text, index) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      if (index === 0) paragraph.className = 'lead';
      intro.append(paragraph);
    });
    fragment.append(intro);
  }
  if (aboutHighlights.length) {
    const grid = document.createElement('div');
    grid.className = 'bio-grid';
    aboutHighlights.forEach((item, index) => {
      const points = Array.isArray(item.points) ? item.points.filter(point => point
        && typeof point.label === 'string' && point.label.trim()
        && typeof point.body === 'string' && point.body.trim()) : [];
      const card = document.createElement('article');
      card.className = 'bio-card' + (points.length ? ' bio-experience' : '');
      const heading = document.createElement('div');
      heading.className = 'bio-card-title';
      const title = document.createElement('h3');
      title.textContent = item.title;
      heading.append(createOrganisationMark(item.organisation, true) || createIconBadge(item.icons || item.icon), title);
      if (points.length) {
        heading.classList.add('bio-grid-heading', 'section-heading-banner');
        heading.id = 'bio-highlight-heading-' + index;
        card.setAttribute('aria-labelledby', heading.id);
        fragment.append(heading);
      } else {
        card.append(heading);
      }
      if (points.length) {
        const list = document.createElement('ul');
        list.className = 'bio-points';
        points.forEach(point => {
          const row = document.createElement('li');
          const label = document.createElement('strong');
          label.textContent = point.label;
          const body = document.createElement('span');
          body.textContent = point.body;
          const identity = document.createElement('div');
          identity.className = 'bio-point-identity';
          const logo = createOrganisationMark(point.organisation, true);
          if (logo) identity.append(logo);
          identity.append(label);
          row.append(identity, body);
          list.append(row);
        });
        card.append(list);
      } else {
        const body = document.createElement('p');
        body.textContent = item.body;
        card.append(body);
      }
      grid.append(card);
    });
    fragment.append(grid);
  }
  if (exploreLink) fragment.append(exploreLink);
  about.replaceChildren(fragment);
}

const work = Array.isArray(content.work) ? content.work.filter(item => item && typeof item.title === 'string' && item.title.trim() && typeof item.detail === 'string' && item.detail.trim()) : [];
if (work.length) {
  const container = document.querySelector('#work-portfolio .row-body');
  container.replaceChildren();
  work.forEach(item => {
    const article = document.createElement('article');
    article.className = 'portfolio-entry';
    const title = document.createElement('h3');
    title.textContent = item.title;
    const detail = document.createElement('p');
    detail.className = 'blog-abstract';
    detail.textContent = item.detail;
    const blogMark = createOrganisationMark(item.organisation);
    if (blogMark) blogMark.classList.add('blog-icon');
    article.append(blogMark || createIconBadge('pen', 'blog-icon'), title, detail);
    const url = safeUrl(item.url, 'content');
    if (url) {
      const link = document.createElement('a');
      link.className = 'text-link';
      link.textContent = typeof item.linkLabel === 'string' && item.linkLabel.trim() ? item.linkLabel : 'Read blog post';
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      article.append(link);
    }
    container.append(article);
  });
}

const posts = Array.isArray(content.writing) ? content.writing.filter(item => item && typeof item.title === 'string' && item.title.trim() && ((typeof item.body === 'string' && item.body.trim()) || safeUrl(item.url, 'content'))) : [];
if (posts.length) {
  document.querySelector('.writing-section').hidden = false;
  const container = document.getElementById('writing-posts');
  document.getElementById('writing-empty').hidden = true;
  const status = document.querySelector('.writing-section .section-top .small-tag');
  status.textContent = posts.length === 1 ? '1 NOTE' : posts.length + ' NOTES';
  posts.forEach(item => {
    const article = document.createElement('details');
    article.className = 'writing-post';
    const summary = document.createElement('summary');
    const title = document.createElement('h3');
    title.textContent = item.title;
    const arrow = document.createElement('span');
    arrow.className = 'post-toggle';
    arrow.textContent = '+';
    arrow.setAttribute('aria-hidden', 'true');
    summary.append(title, arrow);
    article.append(summary);
    const body = document.createElement('div');
    body.className = 'post-body';
    if (typeof item.date === 'string' && item.date.trim()) {
      const date = document.createElement('p');
      date.className = 'eyebrow';
      date.textContent = item.date;
      body.append(date);
    }
    if (typeof item.excerpt === 'string' && item.excerpt.trim()) {
      const excerpt = document.createElement('p');
      excerpt.className = 'post-excerpt';
      excerpt.textContent = item.excerpt;
      body.append(excerpt);
    }
    if (typeof item.body === 'string') {
      item.body.split(/\n\s*\n/).filter(p => p.trim()).forEach(text => {
        const p = document.createElement('p');
        p.textContent = text.trim();
        body.append(p);
      });
    }
    const url = safeUrl(item.url, 'content');
    if (url) {
      const link = document.createElement('a');
      link.className = 'text-link';
      link.textContent = 'Read the full piece';
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      body.append(link);
    }
    article.append(body);
    container.append(article);
  });
  container.hidden = false;
}


// Text labels stay clear; a shared visual cue marks links that open elsewhere.
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  if (!link.hasAttribute('title')) link.title = 'Opens in a new tab';
});


