import { site, filters, projects, skills, labs, timeline, contentFr } from './data.js';

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function localizedAttrs(en, fr = en) {
  return `data-en="${escapeHtml(en)}" data-fr="${escapeHtml(fr)}"`;
}

function ariaAttrs(en, fr = en) {
  return `aria-label="${escapeHtml(en)}" data-aria-en="${escapeHtml(en)}" data-aria-fr="${escapeHtml(fr)}"`;
}

function chip(text, className = '') {
  return `<span class="chip ${className}">${escapeHtml(text)}</span>`;
}

function categoryFor(project, language) {
  const category = project.categories.find((item) => item !== 'case-study') || 'case-study';
  if (language === 'fr') return contentFr.filters[category] || category;
  return filters.find((item) => item.id === category)?.label || category;
}

function projectField(project, field) {
  const fr = contentFr.projects[project.id] || {};
  return { en: project[field], fr: fr[field] ?? project[field] };
}

function projectLinks(project) {
  const links = [];
  if (project.repo) {
    links.push(`<a class="card-link" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer" ${ariaAttrs(`Open ${project.title} repository`, `Ouvrir le dépôt ${project.title}`)}><span ${localizedAttrs('Code ↗', 'Code ↗')}>Code ↗</span></a>`);
  }
  if (project.demo) {
    links.push(`<a class="card-link" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer" ${ariaAttrs(`Open ${project.title} live demo`, `Ouvrir la démo en ligne ${project.title}`)}><span ${localizedAttrs('Live ↗', 'Démo ↗')}>Live ↗</span></a>`);
  }
  if (!links.length) {
    links.push(`<span class="private-badge" ${localizedAttrs('Private', 'Privé')}>Private</span>`);
  }
  return links.join('');
}

function projectCard(project) {
  const pitch = projectField(project, 'pitch');
  const status = projectField(project, 'status');
  const role = projectField(project, 'role');
  const categoryEn = categoryFor(project, 'en');
  const categoryFr = categoryFor(project, 'fr');
  return `
    <article class="project-card reveal" data-project-id="${escapeHtml(project.id)}">
      <div class="project-art ${escapeHtml(project.art)}">
        <span class="project-glyph" aria-hidden="true">${escapeHtml(project.glyph)}</span>
        <span class="project-category" ${localizedAttrs(categoryEn, categoryFr)}>${escapeHtml(categoryEn)}</span>
        <span class="art-grid" aria-hidden="true"></span>
      </div>
      <div class="project-card-body">
        <div class="project-card-top">
          <span class="status-badge status-${escapeHtml(project.statusType)}" ${localizedAttrs(status.en, status.fr)}>${escapeHtml(status.en)}</span>
        </div>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-pitch" ${localizedAttrs(pitch.en, pitch.fr)}>${escapeHtml(pitch.en)}</p>
        <ul class="chip-list">${project.stack.slice(0, 4).map((item) => `<li>${chip(item)}</li>`).join('')}</ul>
        <div class="project-card-footer">
          <span class="project-role" ${localizedAttrs(role.en, role.fr)}>${escapeHtml(role.en)}</span>
          <div class="project-card-actions">${projectLinks(project)}</div>
        </div>
        <button class="details-button" type="button" data-details="${escapeHtml(project.id)}" ${ariaAttrs(`Open details for ${project.title}`, `Ouvrir les détails de ${project.title}`)}><span ${localizedAttrs('View details', 'Voir les détails')}>View details</span> <span aria-hidden="true">→</span></button>
      </div>
    </article>`;
}

function renderAbout() {
  const bio = document.getElementById('about-bio');
  bio.setAttribute('data-en', site.about);
  bio.setAttribute('data-fr', contentFr.site.about);
  bio.textContent = site.about;

  document.getElementById('stats-grid').innerHTML = site.stats.map((stat, index) => `
    <li class="stat-card reveal">
      <span class="stat-value"><span class="count-up" data-value="${stat.value}">0</span>${escapeHtml(stat.suffix)}</span>
      <span class="stat-label" ${localizedAttrs(stat.label, contentFr.site.stats[index])}>${escapeHtml(stat.label)}</span>
    </li>`).join('');
  document.getElementById('year').textContent = new Date().getFullYear();
}

function renderFilters() {
  document.getElementById('filter-bar').innerHTML = filters.map((filter, index) => `
    <button class="filter-button ${index === 0 ? 'is-active' : ''}" type="button" data-filter="${escapeHtml(filter.id)}" aria-pressed="${index === 0}" ${localizedAttrs(filter.label, contentFr.filters[filter.id])}>${escapeHtml(filter.label)}</button>`).join('');
}

function renderProjects() {
  document.getElementById('featured-projects').innerHTML = projects.filter((project) => project.featured).map(projectCard).join('');
  document.getElementById('archive-projects').innerHTML = projects.filter((project) => !project.featured).map(projectCard).join('');
}

function skillLabel(group, item) {
  const frGroup = contentFr.skills[group.group] || {};
  const frItem = frGroup.items?.[item.name] || {};
  return {
    name: { en: item.name, fr: frItem.name || item.name },
    evidence: { en: item.evidence, fr: contentFr.evidence[item.evidence] || item.evidence },
    usedIn: { en: item.usedIn, fr: frItem.usedIn || item.usedIn }
  };
}

function renderSkills() {
  document.getElementById('skills-grid').innerHTML = skills.map((group) => {
    const groupFr = contentFr.skills[group.group] || {};
    return `
    <article class="skill-group reveal">
      <div class="skill-group-head">
        <h3 ${localizedAttrs(group.group, groupFr.name || group.group)}>${escapeHtml(group.group)}</h3>
        <span class="skill-count">${group.items.length}</span>
      </div>
      <ul>${group.items.map((item) => {
        const value = skillLabel(group, item);
        const ariaEn = `${item.name}: ${value.evidence.en}, ${value.usedIn.en}`;
        const ariaFr = `${value.name.fr}: ${value.evidence.fr}, ${value.usedIn.fr}`;
        return `
        <li class="skill-item" tabindex="0" aria-label="${escapeHtml(ariaEn)}" data-label-en="${escapeHtml(ariaEn)}" data-label-fr="${escapeHtml(ariaFr)}">
          <span class="skill-name" ${localizedAttrs(value.name.en, value.name.fr)}>${escapeHtml(value.name.en)}</span>
          <span class="evidence evidence-${escapeHtml(item.evidence.toLowerCase())}" ${localizedAttrs(value.evidence.en, value.evidence.fr)}>${escapeHtml(value.evidence.en)}</span>
          <span class="skill-use" ${localizedAttrs(`↳ ${value.usedIn.en}`, `↳ ${value.usedIn.fr}`)}>↳ ${escapeHtml(value.usedIn.en)}</span>
        </li>`;
      }).join('')}</ul>
    </article>`;
  }).join('');
}

function renderLabs() {
  document.getElementById('labs-grid').innerHTML = labs.map((lab) => {
    const fr = contentFr.labs[lab.id] || {};
    return `
    <article class="lab-card reveal">
      <div class="lab-icon" aria-hidden="true">${escapeHtml(lab.glyph)}</div>
      <h3 ${localizedAttrs(lab.title, fr.title || lab.title)}>${escapeHtml(lab.title)}</h3>
      <p ${localizedAttrs(lab.summary, fr.summary || lab.summary)}>${escapeHtml(lab.summary)}</p>
      <ul class="chip-list">${lab.stack.map((item) => `<li>${chip(item)}</li>`).join('')}</ul>
      <p class="lab-outcome"><span aria-hidden="true">✓</span> <span ${localizedAttrs(lab.outcome, fr.outcome || lab.outcome)}>${escapeHtml(lab.outcome)}</span></p>
    </article>`;
  }).join('');
}

function renderTimeline() {
  document.getElementById('timeline').innerHTML = timeline.map((item) => {
    const fr = contentFr.timeline[item.id] || {};
    return `
    <li class="timeline-item reveal">
      <span class="timeline-node" aria-hidden="true"></span>
      <article class="timeline-card">
        <div class="timeline-meta"><span class="timeline-date">${escapeHtml(item.date)}</span><span class="timeline-tag" ${localizedAttrs(item.tag, fr.tag || item.tag)}>${escapeHtml(item.tag)}</span></div>
        <h3 ${localizedAttrs(item.title, fr.title || item.title)}>${escapeHtml(item.title)}</h3>
        <p class="timeline-org" ${localizedAttrs(item.org, fr.org || item.org)}>${escapeHtml(item.org)}</p>
        <p ${localizedAttrs(item.description, fr.description || item.description)}>${escapeHtml(item.description)}</p>
      </article>
    </li>`;
  }).join('');
}

export function renderAll() {
  renderAbout();
  renderFilters();
  renderProjects();
  renderSkills();
  renderLabs();
  renderTimeline();
}
