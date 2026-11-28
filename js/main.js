import { initI18n, applyI18n } from './i18n.js';
import { initBoot } from './boot.js';
import { initParticles } from './particles.js';
import { initTyping } from './typing.js';
import { initReveal } from './reveal.js';
import { renderAll } from './render.js';
import { initProjects } from './projects.js';
import { initContact } from './contact.js';

document.documentElement.classList.add('js-ready');

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  renderAll();
  applyI18n();
  initBoot();
  initParticles();
  initTyping();
  initReveal();
  initProjects();
  initContact();
});
