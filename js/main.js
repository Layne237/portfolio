// Entry module: initializes all feature modules once the DOM is ready.

import { initBoot } from './boot.js';
import { initParticles } from './particles.js';
import { initTyping } from './typing.js';
import { initReveal } from './reveal.js';
import { renderAll } from './render.js';
import { initProjects } from './projects.js';
import { initContact } from './contact.js';

document.addEventListener('DOMContentLoaded', () => {
  initBoot();
  renderAll();
  initParticles();
  initTyping();
  initReveal();
  initProjects();
  initContact();
});
