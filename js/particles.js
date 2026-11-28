export function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  const hero = document.getElementById('home');
  if (!canvas || !hero) return;
  const context = canvas.getContext('2d');
  if (!context || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.remove();
    return;
  }

  let nodes = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let visible = true;
  let pointer = { x: -1000, y: -1000 };
  const maxDistance = 150;

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = width < 768 ? 28 : 60;
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.4 + 0.6
    }));
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    nodes.forEach((node, index) => {
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      const pointerDistance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
      if (pointerDistance < 120 && pointerDistance > 0) {
        node.x += ((node.x - pointer.x) / pointerDistance) * 0.6;
        node.y += ((node.y - pointer.y) / pointerDistance) * 0.6;
      }

      for (let next = index + 1; next < nodes.length; next += 1) {
        const other = nodes[next];
        const distance = Math.hypot(node.x - other.x, node.y - other.y);
        if (distance < maxDistance) {
          context.strokeStyle = `rgba(0, 229, 255, ${(1 - distance / maxDistance) * 0.16})`;
          context.lineWidth = 0.7;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }

      context.fillStyle = 'rgba(0, 229, 255, 0.55)';
      context.beginPath();
      context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      context.fill();
    });
  };

  const loop = () => {
    if (!visible) return;
    draw();
    frame = window.requestAnimationFrame(loop);
  };

  const start = () => {
    if (visible || frame) return;
    visible = true;
    loop();
  };

  const stop = () => {
    visible = false;
    window.cancelAnimationFrame(frame);
    frame = 0;
  };

  resize();
  loop();
  window.addEventListener('resize', resize, { passive: true });
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { pointer = { x: -1000, y: -1000 }; });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) start();
      else stop();
    }, { threshold: 0.02 });
    observer.observe(hero);
  }
}
