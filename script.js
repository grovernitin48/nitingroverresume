const seatButtons = document.querySelectorAll('[data-seat]');
const selectedSeat = document.querySelector('#selected-seat');

seatButtons.forEach((button) => {
  button.addEventListener('click', () => {
    seatButtons.forEach((seat) => {
      seat.classList.remove('selected');
      seat.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('selected');
    button.setAttribute('aria-pressed', 'true');
    selectedSeat.textContent = button.dataset.seat;
  });
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const siteHeader = document.querySelector('.site-header');
const readingProgress = siteHeader.querySelector('.reading-progress');
const sectionLinks = [...siteHeader.querySelectorAll('nav a')].map((link) => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));
let scrollFrame = null;
let currentLink = null;

const updateNavigation = () => {
  scrollFrame = null;
  const marker = siteHeader.getBoundingClientRect().bottom + 56;
  let activeLink = null;
  sectionLinks.forEach(({ link, section }) => {
    if (section.getBoundingClientRect().top <= marker) activeLink = link;
  });
  if (activeLink !== currentLink) {
    currentLink?.removeAttribute('aria-current');
    activeLink?.setAttribute('aria-current', 'location');
    currentLink = activeLink;
  }
  const scrollDistance = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollDistance > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollDistance)) : 0;
  readingProgress.style.setProperty('--progress', progress);
};

const scheduleNavigationUpdate = () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateNavigation);
};
window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
new ResizeObserver(scheduleNavigationUpdate).observe(document.querySelector('main'));
updateNavigation();

if (!prefersReducedMotion) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      reveal.unobserve(target);
      target.animate(
        [{ opacity: 0.65, translate: '0 14px' }, { opacity: 1, translate: '0 0' }],
        { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' },
      );
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.hero-copy, .section-heading, .strength, .project-info, .timeline-item, .about-heading, .skills-copy')
    .forEach((section) => reveal.observe(section));
}

const workFilters = document.querySelector('.work-filters');
const filterStatus = document.querySelector('.filter-status');
const projects = [...document.querySelectorAll('[data-industry]')];

if (workFilters && filterStatus && projects.length) {
  const buttons = [...workFilters.querySelectorAll('[data-filter]')];
  workFilters.hidden = false;
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      projects.forEach((project) => {
        project.hidden = filter !== 'all' && project.dataset.industry !== filter;
      });
      const count = projects.filter((project) => !project.hidden).length;
      filterStatus.textContent = `Showing ${count} ${count === 1 ? 'project' : 'projects'}.`;
      scheduleNavigationUpdate();
    });
  });
}

const addTilt = (surface, target, { baseX = 0, baseY = 0, range = 12, glare = false }) => {
  let frame = null;
  surface.addEventListener('pointermove', (event) => {
    const rect = surface.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      target.style.setProperty('--rx', `${baseX - (y - 0.5) * range}deg`);
      target.style.setProperty('--ry', `${baseY + (x - 0.5) * range * 1.4}deg`);
      if (glare) {
        target.style.setProperty('--gx', `${x * 100}%`);
        target.style.setProperty('--gy', `${y * 100}%`);
        target.style.setProperty('--glare', '1');
      }
    });
  });
  surface.addEventListener('pointerleave', () => {
    if (frame) cancelAnimationFrame(frame);
    ['--rx', '--ry', '--gx', '--gy', '--glare'].forEach((name) => target.style.removeProperty(name));
  });
};

if (canHover && !prefersReducedMotion) {
  const heroScene = document.querySelector('[data-tilt-scene]');
  if (heroScene) addTilt(heroScene, heroScene.querySelector('.hero-stage'), { baseX: 6, baseY: -8, range: 16 });
  document.querySelectorAll('[data-tilt]').forEach((card) => addTilt(card, card, { range: 10, glare: true }));
}

const globe = document.querySelector('[data-skill-globe]');

if (globe) {
  const tags = [...globe.querySelectorAll('.globe-tags span')];
  const rings = globe.querySelector('.globe-rings');
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points = tags.map((_, index) => {
    const y = 1 - ((index + 0.5) * 2) / tags.length;
    const ring = Math.sqrt(1 - y * y);
    return { x: Math.cos(index * goldenAngle) * ring, y, z: Math.sin(index * goldenAngle) * ring };
  });
  const autoSpeed = prefersReducedMotion ? 0 : 0.00025;
  const maxTilt = 1.2;
  let angleX = -0.35;
  let angleY = 0;
  let velocityX = 0;
  let velocityY = 0;
  let radius = 0;
  let dragging = false;
  let pointer = null;
  let visible = false;
  let frame = null;
  let lastTime = 0;

  const clampTilt = () => { angleX = Math.max(-maxTilt, Math.min(maxTilt, angleX)); };

  const render = () => {
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);
    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    points.forEach((point, index) => {
      const x = point.x * cosY + point.z * sinY;
      const z1 = -point.x * sinY + point.z * cosY;
      const y = point.y * cosX - z1 * sinX;
      const z = point.y * sinX + z1 * cosX;
      const tag = tags[index];
      tag.style.transform = `translate(-50%, -50%) translate3d(${(x * radius).toFixed(1)}px, ${(y * radius).toFixed(1)}px, ${(z * radius).toFixed(1)}px)`;
      tag.style.opacity = (0.3 + ((z + 1) / 2) * 0.7).toFixed(2);
    });
    rings.style.transform = `rotateX(${angleX}rad) rotateY(${angleY}rad)`;
  };

  const tick = (time) => {
    const delta = lastTime ? Math.min(time - lastTime, 50) : 16;
    lastTime = time;
    if (!dragging) {
      angleY += (autoSpeed + velocityY) * delta;
      angleX += velocityX * delta;
      velocityX *= 0.94;
      velocityY *= 0.94;
      clampTilt();
    }
    render();
    frame = visible ? requestAnimationFrame(tick) : null;
  };

  const start = () => {
    if (!frame && visible && !prefersReducedMotion) {
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    }
  };

  const measure = () => {
    radius = globe.offsetWidth * 0.4;
    render();
  };

  globe.addEventListener('pointerdown', (event) => {
    dragging = true;
    pointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    velocityX = 0;
    velocityY = 0;
    globe.classList.add('dragging');
    globe.setPointerCapture(event.pointerId);
  });

  globe.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    const dt = Math.max(event.timeStamp - pointer.time, 1);
    angleY += dx * 0.008;
    angleX -= dy * 0.008;
    clampTilt();
    velocityY = prefersReducedMotion ? 0 : (dx * 0.008) / dt;
    velocityX = prefersReducedMotion ? 0 : (-dy * 0.008) / dt;
    pointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    if (prefersReducedMotion) render();
  });

  const endDrag = () => {
    dragging = false;
    globe.classList.remove('dragging');
  };
  globe.addEventListener('pointerup', endDrag);
  globe.addEventListener('pointercancel', endDrag);

  new ResizeObserver(measure).observe(globe);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start();
  }).observe(globe);
  measure();
}

const copyEmailButton = document.querySelector('[data-copy-email]');
const copyStatus = document.querySelector('.copy-status');

if (copyEmailButton && copyStatus) {
  let resetTimer = null;
  copyEmailButton.addEventListener('click', async () => {
    const email = copyEmailButton.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailButton.textContent = 'Copied ✓';
      copyStatus.textContent = `${email} copied to your clipboard.`;
    } catch {
      copyStatus.textContent = `Copy unavailable — email me at ${email}.`;
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyEmailButton.textContent = 'Copy email';
      copyStatus.textContent = '';
    }, 3000);
  });
}
