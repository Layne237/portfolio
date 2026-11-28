import { site, filters, projects, skills, labs, timeline } from './data.js';

const categoryLabels = {
  all: 'All',
  web: 'Web',
  mobile: 'Mobile',
  cloud: 'Cloud & Security',
  ai: 'AI',
  hackathon: 'Hackathon',
  'case-study': 'Case study'
};

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function chip(text, className = '') {
  return `<span class="chip ${className}">${escapeHtml(text)}</span>`;
}

function categoryLabel(project) {
  const known = project.categories.find((category) => category !== 'case-study');
  return categoryLabels[known] || categoryLabels[project.categories[0]] || 'Project';
}

function projectLinks(project) {
  const links = [];
  if (project.repo) {
    links.push(`<a class="card-link" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(project.title)} repository">Code ↗</a>`);
  }
  if (project.demo) {
    links.push(`<a class="card-link" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(project.title)} live demo">Live ↗</a>`);
  }
  if (!links.length) {
    links.push('<span class="private-badge">Private</span>');
  }
  return links.join('');
}

function projectCard(project) {
  return `
    <article class="project-card reveal" data-project-id="${escapeHtml(project.id)}">
      <div class="project-art ${escapeHtml(project.art)}">
        <span class="project-glyph" aria-hidden="true">${escapeHtml(project.glyph)}</span>
        <span class="project-category">${escapeHtml(categoryLabel(project))}</span>
        <span class="art-grid" aria-hidden="true"></span>
      </div>
      <div class="project-card-body">
        <div class="project-card-top">
          <span class="status-badge status-${escapeHtml(project.statusType)}">${escapeHtml(project.status)}</span>
        </div>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-pitch">${escapeHtml(project.pitch)}</p>
        <ul class="chip-list">${project.stack.slice(0, 4).map((item) => `<li>${chip(item)}</li>`).join('')}</ul>
        <div class="project-card-footer">
          <span class="project-role">${escapeHtml(project.role)}</span>
          <div class="project-card-actions">${projectLinks(project)}</div>
        </div>
        <button class="details-button" type="button" data-details="${escapeHtml(project.id)}" aria-label="Open details for ${escapeHtml(project.title)}">View details <span aria-hidden="true">→</span></button>
      </div>
    </article>`;
}

function renderAbout() {
  document.getElementById('about-bio').textContent = site.about;
  document.getElementById('stats-grid').innerHTML = site.stats.map((stat) => `
    <li class="stat-card reveal">
      <span class="stat-value"><span class="count-up" data-value="${stat.value}">0</span>${escapeHtml(stat.suffix)}</span>
      <span class="stat-label">${escapeHtml(stat.label)}</span>
    </li>`).join('');
  document.getElementById('year').textContent = new Date().getFullYear();
}

function renderFilters() {
  document.getElementById('filter-bar').innerHTML = filters.map((filter, index) => `
    <button class="filter-button ${index === 0 ? 'is-active' : ''}" type="button" data-filter="${escapeHtml(filter.id)}" aria-pressed="${index === 0}">${escapeHtml(filter.label)}</button>`).join('');
}

function renderProjects() {
  document.getElementById('featured-projects').innerHTML = projects.filter((project) => project.featured).map(projectCard).join('');
  document.getElementById('archive-projects').innerHTML = projects.filter((project) => !project.featured).map(projectCard).join('');
}

function renderSkills() {
  document.getElementById('skills-grid').innerHTML = skills.map((group) => `
    <article class="skill-group reveal">
      <div class="skill-group-head">
        <h3>${escapeHtml(group.group)}</h3>
        <span class="skill-count">${group.items.length}</span>
      </div>
      <ul>${group.items.map((item) => `
        <li class="skill-item" tabindex="0" aria-label="${escapeHtml(item.name)}: ${escapeHtml(item.evidence)}, used in ${escapeHtml(item.usedIn)}">
          <span class="skill-name">${escapeHtml(item.name)}</span>
          <span class="evidence evidence-${escapeHtml(item.evidence.toLowerCase())}">${escapeHtml(item.evidence)}</span>
          <span class="skill-use">↳ ${escapeHtml(item.usedIn)}</span>
        </li>`).join('')}</ul>
    </article>`).join('');
}

function renderLabs() {
  document.getElementById('labs-grid').innerHTML = labs.map((lab) => `
    <article class="lab-card reveal">
      <div class="lab-icon" aria-hidden="true">${escapeHtml(lab.glyph)}</div>
      <h3>${escapeHtml(lab.title)}</h3>
      <p>${escapeHtml(lab.summary)}</p>
      <ul class="chip-list">${lab.stack.map((item) => `<li>${chip(item)}</li>`).join('')}</ul>
      <p class="lab-outcome"><span aria-hidden="true">✓</span> ${escapeHtml(lab.outcome)}</p>
    </article>`).join('');
}

function renderTimeline() {
  document.getElementById('timeline').innerHTML = timeline.map((item) => `
    <li class="timeline-item reveal">
      <span class="timeline-node" aria-hidden="true"></span>
      <article class="timeline-card">
        <div class="timeline-meta"><span class="timeline-date">${escapeHtml(item.date)}</span><span class="timeline-tag">${escapeHtml(item.tag)}</span></div>
        <h3>${escapeHtml(item.title)}</h3>
        <p class="timeline-org">${escapeHtml(item.org)}</p>
        <p>${escapeHtml(item.description)}</p>
      </article>
    </li>`).join('');
}

export function renderAll() {
  renderAbout();
  renderFilters();
  renderProjects();
  renderSkills();
  renderLabs();
  renderTimeline();
}
