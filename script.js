// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

// ---------- Active section scroll-spy ----------
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[data-section]');

function updateActiveNav() {
  const scrollPos = window.scrollY + 180;
  let currentId = '';

  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      currentId = sec.getAttribute('id');
    }
  });

  navAnchors.forEach(a => {
    a.classList.toggle('is-active', a.dataset.section === currentId);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('load', updateActiveNav);

// ---------- Scroll reveal ----------
const revealTargets = document.querySelectorAll(
  '.bracket-card, .feature-card, .package-strip, .gd-lab, .about__grid, .connect__grid'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => io.observe(el));

// ---------- Hero role typing ----------
const roles = [
  'AI Undergraduate',
  'Computer Vision',
  'Efficient AI',
  'C++ & Python Developer'
];
const roleEl = document.getElementById('typedRole');
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!roleEl) return;
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    roleEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    roleEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 70);
}
if (roleEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typeLoop();
} else if (roleEl) {
  roleEl.textContent = roles[0];
}

// ---------- Subtle ambient neural-node network ----------
const bgCanvas = document.getElementById('neuralCanvas');
if (bgCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const bctx = bgCanvas.getContext('2d');
  let nodes = [];

  function resizeBg() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener('resize', resizeBg);

  for (let i = 0; i < 28; i++) {
    nodes.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35
    });
  }

  function animateNodes() {
    bctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > bgCanvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > bgCanvas.height) n.vy *= -1;

      bctx.fillStyle = 'rgba(201, 162, 39, 0.35)';
      bctx.beginPath();
      bctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
      bctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140) {
          bctx.strokeStyle = `rgba(201, 162, 39, ${0.12 * (1 - dist / 140)})`;
          bctx.lineWidth = 1;
          bctx.beginPath();
          bctx.moveTo(n.x, n.y);
          bctx.lineTo(m.x, m.y);
          bctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateNodes);
  }
  animateNodes();
}

// ---------- Interactive 2D Gradient Descent Lab ----------
const gdCanvas = document.getElementById('gdCanvas');
const gdLossEl = document.getElementById('gdLoss');
const gdResetBtn = document.getElementById('gdReset');

if (gdCanvas) {
  const ctx = gdCanvas.getContext('2d');
  let points = [];
  let w = 0.5;
  let b = 0.2;

  function seedPoints() {
    points = [
      { x: 0.12, y: 0.22 },
      { x: 0.25, y: 0.31 },
      { x: 0.38, y: 0.45 },
      { x: 0.52, y: 0.50 },
      { x: 0.67, y: 0.68 },
      { x: 0.81, y: 0.79 },
      { x: 0.90, y: 0.86 }
    ];
    w = 0.1;
    b = 0.5;
  }
  seedPoints();

  gdCanvas.addEventListener('click', (e) => {
    const rect = gdCanvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = 1 - (e.clientY - rect.top) / rect.height;
    points.push({ x: Math.max(0.02, Math.min(0.98, nx)), y: Math.max(0.05, Math.min(0.95, ny)) });
  });

  gdResetBtn?.addEventListener('click', seedPoints);

  function stepGD() {
    const cw = gdCanvas.width = gdCanvas.clientWidth;
    const ch = gdCanvas.height = gdCanvas.clientHeight;

    if (points.length > 0) {
      const lr = 0.08;
      let dw = 0;
      let db = 0;
      let loss = 0;

      for (const p of points) {
        const pred = w * p.x + b;
        const err = pred - p.y;
        dw += (2 / points.length) * err * p.x;
        db += (2 / points.length) * err;
        loss += err * err;
      }
      w -= lr * dw;
      b -= lr * db;
      loss /= points.length;
      if (gdLossEl) gdLossEl.textContent = `MSE Loss: ${loss.toFixed(4)}`;
    }

    ctx.clearRect(0, 0, cw, ch);

    // Subtle grid
    ctx.strokeStyle = 'rgba(201,162,39,0.06)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < cw; gx += 40) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, ch); ctx.stroke();
    }
    for (let gy = 0; gy < ch; gy += 40) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(cw, gy); ctx.stroke();
    }

    // Residual lines + data points
    for (const p of points) {
      const px = p.x * cw;
      const py = (1 - p.y) * ch;
      const predY = (1 - (w * p.x + b)) * ch;

      ctx.strokeStyle = 'rgba(91, 140, 123, 0.45)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, predY); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#ECE8DE';
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
    }

    // Regression line
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, (1 - b) * ch);
    ctx.lineTo(cw, (1 - (w + b)) * ch);
    ctx.stroke();

    requestAnimationFrame(stepGD);
  }
  stepGD();
}

// ---------- Footer year ----------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
