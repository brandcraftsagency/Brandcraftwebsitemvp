const dropdownTrigger = document.querySelector('.dropdown-trigger');
const dropdownMenu = document.querySelector('.dropdown-menu');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const scrollTopButton = document.querySelector('.scroll-top');
const revealTargets = document.querySelectorAll('main > section, .service-row');

dropdownTrigger.addEventListener('click', () => {
  const open = dropdownMenu.classList.toggle('open');
  dropdownTrigger.setAttribute('aria-expanded', open);
});

menuToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-dropdown')) {
    dropdownMenu.classList.remove('open');
    dropdownTrigger.setAttribute('aria-expanded', 'false');
  }
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => siteNav.classList.remove('open'));
});

revealTargets.forEach((section) => section.classList.add('scroll-reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle('is-visible', entry.isIntersecting);
  });
}, { threshold: 0.12 });

revealTargets.forEach((section) => revealObserver.observe(section));

const updateScrollTopVisibility = () => {
  const distanceFromBottom = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
  scrollTopButton.classList.toggle('visible', distanceFromBottom < 360 && window.scrollY > 320);
};

window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
window.addEventListener('resize', updateScrollTopVisibility);

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

updateScrollTopVisibility();
