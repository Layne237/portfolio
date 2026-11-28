import { t } from './i18n.js';

function storageGet(key) {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    return;
  }
}

function initNavigation() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');
  const header = document.getElementById('header');
  const progress = document.getElementById('scroll-progress');
  if (!toggle || !nav || !header) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', t('navOpen'));
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? t('navClose') : t('navOpen'));
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('portfolio:languagechange', () => {
    toggle.setAttribute('aria-label', nav.classList.contains('is-open') ? t('navClose') : t('navOpen'));
  });

  const navLinks = Array.from(nav.querySelectorAll('[data-nav]'));
  const sections = navLinks.map((link) => document.getElementById(link.dataset.nav)).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isActive = link.dataset.nav === entry.target.id;
          link.classList.toggle('is-active', isActive);
          if (isActive) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  if (progress) {
    let scheduled = false;
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
      scheduled = false;
    };
    window.addEventListener('scroll', () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(updateProgress);
    }, { passive: true });
    updateProgress();
  }
}

export function initBoot() {
  initNavigation();
  const boot = document.getElementById('boot');
  const linesContainer = document.getElementById('boot-lines');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!boot || !linesContainer || reducedMotion || storageGet('portfolioBooted') === '1') {
    boot?.remove();
    return;
  }

  boot.classList.add('is-active');
  const lines = [t('boot1'), t('boot2'), t('boot3')];
  const timers = [];
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    timers.forEach(window.clearTimeout);
    storageSet('portfolioBooted', '1');
    boot.classList.add('is-done');
    window.removeEventListener('keydown', skip);
    boot.removeEventListener('click', skip);
    window.setTimeout(() => boot.remove(), 400);
  };

  const skip = (event) => {
    if (event.type === 'keydown' && !['Enter', ' ', 'Escape'].includes(event.key)) return;
    finish();
  };

  window.addEventListener('keydown', skip);
  boot.addEventListener('click', skip);

  let delay = 120;
  lines.forEach((line) => {
    const paragraph = document.createElement('p');
    paragraph.className = 'boot-line';
    linesContainer.appendChild(paragraph);
    for (let index = 0; index <= line.length; index += 1) {
      timers.push(window.setTimeout(() => {
        paragraph.textContent = line.slice(0, index);
        if (index === line.length) paragraph.classList.add('is-complete');
      }, delay));
      delay += 11;
    }
    delay += 90;
  });
  timers.push(window.setTimeout(finish, Math.min(delay + 120, 1450)));
}
