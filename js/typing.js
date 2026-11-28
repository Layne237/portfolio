import { site, contentFr } from './data.js';
import { getLanguage } from './i18n.js';

export function initTyping() {
  const target = document.getElementById('typing-role');
  if (!target) return;

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let timer = 0;

  const roles = () => (getLanguage() === 'fr' ? contentFr.site.roles : site.roles);

  const tick = () => {
    const list = roles();
    const role = list[roleIndex % list.length];
    charIndex += deleting ? -1 : 1;
    target.textContent = role.slice(0, charIndex);

    let delay = deleting ? 45 : 85;
    if (!deleting && charIndex === role.length) {
      deleting = true;
      delay = 1800;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % list.length;
      delay = 350;
    }
    timer = window.setTimeout(tick, delay);
  };

  const start = () => {
    window.clearTimeout(timer);
    roleIndex = 0;
    charIndex = 0;
    deleting = false;
    target.textContent = roles()[0];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = window.setTimeout(tick, 500);
  };

  start();
  window.addEventListener('portfolio:languagechange', start);
}
