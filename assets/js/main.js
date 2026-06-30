/* Theme */
const theme = localStorage.getItem('theme') || 'light';
document.documentElement.classList.toggle('dark', theme === 'dark');

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcons(isDark);
}

function updateThemeIcons(isDark) {
  const sun = document.getElementById('icon-sun');
  const moon = document.getElementById('icon-moon');
  if (sun && moon) {
    sun.classList.toggle('hidden', isDark);
    moon.classList.toggle('hidden', !isDark);
  }
}

updateThemeIcons(theme === 'dark');

/* Header scroll */
const header = document.getElementById('site-header');

function updateHeader() {
  if (!header) return;
  header.classList.toggle('header-scrolled', window.scrollY > 50);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

/* Mobile menu */
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const overlay = document.getElementById('overlay');

function openMenu() {
  if (!mobileMenu || !overlay) return;
  mobileMenu.classList.remove('translate-x-full');
  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.add('opacity-100'), 10);
  document.body.classList.add('overflow-hidden');
}

function closeMenu() {
  if (!mobileMenu || !overlay) return;
  mobileMenu.classList.add('translate-x-full');
  overlay.classList.remove('opacity-100');
  setTimeout(() => overlay.classList.add('hidden'), 300);
  document.body.classList.remove('overflow-hidden');
}

if (menuToggle) {
  menuToggle.addEventListener('click', openMenu);
}

if (overlay) {
  overlay.addEventListener('click', closeMenu);
}

document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

/* LGPD */
function showLGPD() {
  if (localStorage.getItem('lgpd-accepted')) return;
  const popup = document.getElementById('lgpd-popup');
  if (!popup) return;
  setTimeout(() => {
    popup.classList.remove('translate-y-4', 'opacity-0');
    popup.classList.add('translate-y-0', 'opacity-100');
  }, 2000);
}

function acceptLGPD() {
  localStorage.setItem('lgpd-accepted', 'true');
  closeLGPD();
}

function closeLGPD() {
  const popup = document.getElementById('lgpd-popup');
  if (!popup) return;
  popup.classList.remove('translate-y-0', 'opacity-100');
  popup.classList.add('translate-y-4', 'opacity-0');
}

showLGPD();

/* Animated counters */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        animateCounter(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('[data-counter]').forEach((el) => {
  counterObserver.observe(el);
});

/* Form handling */
document.querySelectorAll('form[data-form]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = 'Enviado com sucesso!';
      btn.classList.add('bg-green-600');
      form.reset();
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.classList.remove('bg-green-600');
      }, 3000);
    }, 1500);
  });
});

/* AOS init */
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
  });
}
