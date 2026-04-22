/* ═══════════════════════════════════════════════════
   A. SUVETHA – PORTFOLIO  |  script.js
═══════════════════════════════════════════════════ */

/* ── LOADER ─────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 800);
});

/* ── CUSTOM CURSOR ──────────────────────────────── */
const dot  = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  dot.style.left  = mouseX + 'px';
  dot.style.top   = mouseY + 'px';
});

(function animRing() {
  ringX += (mouseX - ringX) * .12;
  ringY += (mouseY - ringY) * .12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .project-card, .info-card, .contact-item').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
});

/* ── NAVBAR SCROLL ──────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

/* ── MOBILE MENU ────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ── ACTIVE NAV LINK ────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle('active',
          link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: .3 });

sections.forEach(s => sectionObserver.observe(s));

/* ── REVEAL ON SCROLL ───────────────────────────── */
const reveals = document.querySelectorAll('.reveal-up, .reveal-right');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .1, rootMargin: '0px 0px -60px 0px' });

reveals.forEach(el => revealObserver.observe(el));

/* ── SKILL BARS ─────────────────────────────────── */
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        const w = bar.dataset.width;
        bar.style.width = w + '%';
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: .2 });

document.querySelectorAll('.skill-category').forEach(el => barObserver.observe(el));

/* ── COUNTER ANIMATION ──────────────────────────── */
function animateCount(el, target, suffix = '') {
  let start = 0;
  const duration = 1600;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (target % 1 === 0
      ? Math.floor(eased * target)
      : (eased * target).toFixed(2)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(el => {
        const target = parseFloat(el.dataset.target);
        const isFloat = el.dataset.target.includes('.');
        animateCount(el, target, isFloat ? '' : '+');
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: .3 });

document.querySelectorAll('.about-stats').forEach(el => statObserver.observe(el));

/* ── HERO ROLE CYCLE ────────────────────────────── */
const roles = [
  'MCA Student',
  'Full Stack Developer',
  'AI & Cloud Enthusiast',
  'ML Specialist'
];
const roleEl = document.getElementById('roleCycle');
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function typeRole() {
  const current = roles[roleIdx];
  if (!deleting) {
    roleEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeRole, 1800);
      return;
    }
  } else {
    roleEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 50 : 80);
}
setTimeout(typeRole, 1200);

/* ── CONTACT FORM ───────────────────────────────── */
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formNote.style.color = '#ef4444';
    formNote.textContent = 'Please fill in your name, email, and message.';
    return;
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    formNote.style.color = '#ef4444';
    formNote.textContent = 'Please enter a valid email address.';
    return;
  }

  formNote.style.color = '#3b82f6';
  formNote.textContent = 'Sending message...';

  try {
    const formData = new FormData(form);
    const response = await fetch(form.action, {
      method: 'POST',
      body: formData
    });
    
    const data = await response.json();

    if (data.success) {
      formNote.style.color = '#22c55e';
      formNote.textContent = '✓ Message sent successfully!';
      form.reset();
    } else {
      formNote.style.color = '#ef4444';
      formNote.textContent = 'Something went wrong. Please try again.';
    }
  } catch (error) {
    formNote.style.color = '#ef4444';
    formNote.textContent = 'Network error. Please try again later.';
  }
});

/* ── SMOOTH ANCHOR SCROLLING ────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── PARALLAX HERO ──────────────────────────────── */
const glow1 = document.querySelector('.glow-1');
const glow2 = document.querySelector('.glow-2');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (glow1) glow1.style.transform = `translateY(${y * .15}px)`;
  if (glow2) glow2.style.transform = `translateY(${y * .08}px)`;
});
