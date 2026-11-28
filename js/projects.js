import { projects, filters } from './data.js';
import { escapeHtml } from './render.js';

function statusBadge(project) {
  return `<span class="status-badge status-${escapeHtml(project.statusType)}">${escapeHtml(project.status)}</span>`;
}

function detailLinks(project) {
  const links = [];
  if (project.repo) {
    links.push(`<a class="btn btn-primary" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer">View repository ↗</a>`);
  }
  if (project.demo) {
    links.push(`<a class="btn btn-ghost" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer">Open live project ↗</a>`);
  }
  if (!links.length) {
    links.push('<span class="private-badge">Code and demo are private — details shared on request.</span>');
  }
  return links.join('');
}

function dialogMarkup(project) {
  const category = project.categories.find((item) => item !== 'case-study') || 'case-study';
  const label = filters.find((item) => item.id === category)?.label || 'Case study';
  return `
    <div class="dialog-preview ${escapeHtml(project.art)}" aria-hidden="true">
      <span class="project-glyph">${escapeHtml(project.glyph)}</span>
      <span class="dialog-preview-label">${escapeHtml(label)} / ${escapeHtml(project.title)}</span>
    </div>
    <div class="dialog-content">
      <div class="dialog-title-row">
        <div>
          <p class="card-kicker">${escapeHtml(label)}</p>
          <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
        </div>
        ${statusBadge(project)}
      </div>
      <p class="dialog-pitch">${escapeHtml(project.pitch)}</p>
      <dl class="dialog-facts">
        <div><dt>Problem solved</dt><dd>${escapeHtml(project.problem)}</dd></div>
        <div><dt>My role</dt><dd>${escapeHtml(project.role)}</dd></div>
        <div><dt>Team</dt><dd>${escapeHtml(project.team || 'Not disclosed')}</dd></div>
      </dl>
      <div class="dialog-section">
        <h3>Stack</h3>
        <ul class="chip-list">${project.stack.map((item) => `<li><span class="chip">${escapeHtml(item)}</span></li>`).join('')}</ul>
      </div>
      <div class="dialog-section">
        <h3>Key features</h3>
        <ul class="feature-list">${project.features.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>
      <div class="dialog-section">
        <h3>Screenshots</h3>
        <p class="text-muted">Available on request for private work; public repositories show their own previews.</p>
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
