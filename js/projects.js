import { projects, filters, contentFr } from './data.js';
import { escapeHtml } from './render.js';
import { applyI18n, getLanguage, t } from './i18n.js';

function localizedAttrs(en, fr = en) {
  return `data-en="${escapeHtml(en)}" data-fr="${escapeHtml(fr)}"`;
}

function statusBadge(project) {
  const fr = contentFr.projects[project.id] || {};
  return `<span class="status-badge status-${escapeHtml(project.statusType)}" ${localizedAttrs(project.status, fr.status || project.status)}>${escapeHtml(project.status)}</span>`;
}

function categoryFor(project, language) {
  const category = project.categories.find((item) => item !== 'case-study') || 'case-study';
  if (language === 'fr') return contentFr.filters[category] || category;
  return filters.find((item) => item.id === category)?.label || category;
}

function detailLinks(project) {
  const links = [];
  if (project.repo) {
    links.push(`<a class="btn btn-primary" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer">${t('dialogViewRepo')} ↗</a>`);
  }
  if (project.demo) {
    links.push(`<a class="btn btn-ghost" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer">${t('dialogViewLive')} ↗</a>`);
  }
  if (!links.length) {
    links.push(`<span class="private-badge">${t('dialogPrivate')}</span>`);
  }
  return links.join('');
}

function dialogMarkup(project) {
  const fr = contentFr.projects[project.id] || {};
  const labelEn = categoryFor(project, 'en');
  const labelFr = categoryFor(project, 'fr');
  const label = getLanguage() === 'fr' ? labelFr : labelEn;
  const teamEn = project.team || 'Not disclosed';
  const teamFr = fr.team || 'Non communiqué';
  const features = fr.features || project.features;
  return `
    <div class="dialog-preview ${escapeHtml(project.art)}" aria-hidden="true">
      <span class="project-glyph">${escapeHtml(project.glyph)}</span>
      <span class="dialog-preview-label" ${localizedAttrs(`${labelEn} / ${project.title}`, `${labelFr} / ${project.title}`)}>${escapeHtml(labelEn)} / ${escapeHtml(project.title)}</span>
    </div>
    <div class="dialog-content">
      <div class="dialog-title-row">
        <div>
          <p class="card-kicker" ${localizedAttrs(labelEn, labelFr)}>${escapeHtml(labelEn)}</p>
          <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
        </div>
        ${statusBadge(project)}
      </div>
      <p class="dialog-pitch" ${localizedAttrs(project.pitch, fr.pitch || project.pitch)}>${escapeHtml(project.pitch)}</p>
      <dl class="dialog-facts">
        <div><dt data-i18n="dialogProblem">Problem solved</dt><dd ${localizedAttrs(project.problem, fr.problem || project.problem)}>${escapeHtml(project.problem)}</dd></div>
        <div><dt data-i18n="dialogRole">My role</dt><dd ${localizedAttrs(project.role, fr.role || project.role)}>${escapeHtml(project.role)}</dd></div>
        <div><dt data-i18n="dialogTeam">Team</dt><dd ${localizedAttrs(teamEn, teamFr)}>${escapeHtml(teamEn)}</dd></div>
      </dl>
      <div class="dialog-section">
        <h3 data-i18n="dialogStack">Stack</h3>
        <ul class="chip-list">${project.stack.map((item) => `<li><span class="chip">${escapeHtml(item)}</span></li>`).join('')}</ul>
      </div>
      <div class="dialog-section">
        <h3 data-i18n="dialogFeatures">Key features</h3>
        <ul class="feature-list">${project.features.map((item, index) => `<li ${localizedAttrs(item, features[index] || item)}>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>
      <div class="dialog-section">
        <h3 data-i18n="dialogScreenshots">Screenshots</h3>
        <p class="text-muted" data-i18n="dialogScreenshotsText">Available on request for private work; public repositories show their own previews.</p>
      </div>
      <div class="dialog-actions">${detailLinks(project)}</div>
    </div>`;
}

function initFilters() {
  const bar = document.getElementById('filter-bar');
  if (!bar) return;
  const cards = Array.from(document.querySelectorAll('.project-card'));

  bar.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    const filter = button.dataset.filter;
    bar.querySelectorAll('[data-filter]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    cards.forEach((card) => {
      const project = projects.find((entry) => entry.id === card.dataset.projectId);
      const visible = filter === 'all' || project?.categories.includes(filter);
      card.hidden = !visible;
    });
  });
}

function initTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(hover: none)').matches) return;
  const grids = document.querySelectorAll('.project-grid');
  grids.forEach((grid) => {
    grid.addEventListener('pointermove', (event) => {
      const card = event.target.closest('.project-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`);
      card.style.setProperty('--glow-x', `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty('--glow-y', `${((y + 0.5) * 100).toFixed(1)}%`);
      card.classList.add('is-tilting');
    }, { passive: true });

    grid.addEventListener('pointerleave', () => {
      grid.querySelectorAll('.is-tilting').forEach((card) => {
        card.classList.remove('is-tilting');
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
      });
    });
  });
}

function initModal() {
  const dialog = document.getElementById('project-dialog');
  const body = document.getElementById('dialog-body');
  const path = document.getElementById('dialog-path');
  const close = document.getElementById('dialog-close');
  if (!dialog || !body || !close) return;
  let lastFocused = null;

  const openDialog = (id) => {
    const project = projects.find((entry) => entry.id === id);
    if (!project) return;
    lastFocused = document.activeElement;
    body.innerHTML = dialogMarkup(project);
    applyI18n();
    path.textContent = `~/projects/${project.id}`;
    dialog.showModal();
    document.body.classList.add('modal-open');
    close.focus();
  };

  const closeDialog = () => {
    if (dialog.open) dialog.close();
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-details]');
    if (trigger) openDialog(trigger.dataset.details);
  });

  close.addEventListener('click', closeDialog);
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    body.innerHTML = '';
    lastFocused?.focus();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = Array.from(dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

export function initProjects() {
  initFilters();
  initTilt();
  initModal();
}
