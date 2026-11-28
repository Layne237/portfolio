function showElement(element) {
  element.classList.add('is-visible');
}

function countUp(element, duration = 1200) {
  const target = Number(element.dataset.value) || 0;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(target * eased));
    if (progress < 1) window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
}

export function initReveal() {
  const elements = Array.from(document.querySelectorAll('.reveal'));
  const counters = Array.from(document.querySelectorAll('.count-up'));
  const timeline = document.getElementById('timeline');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach(showElement);
    counters.forEach((counter) => { counter.textContent = counter.dataset.value; });
    timeline?.classList.add('is-drawn');
    return;
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      showElement(entry.target);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`);
    revealObserver.observe(element);
  });

  const stats = document.getElementById('stats-grid');
  if (stats) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      counters.forEach((counter) => countUp(counter));
      statsObserver.disconnect();
    }, { threshold: 0.4 });
    statsObserver.observe(stats);
  }

  if (timeline) {
    const timelineObserver = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      timeline.classList.add('is-drawn');
      timelineObserver.disconnect();
    }, { threshold: 0.15 });
    timelineObserver.observe(timeline);
  }
}
