// Mobile Navigation Toggle

const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

// Toggle nav open/close
navToggle.addEventListener('click', () => {
  const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', !isExpanded);
  mainNav.classList.toggle('active');
});

// Close nav when clicking outside
document.addEventListener('click', (e) => {
  const isClickInsideNav = mainNav.contains(e.target);
  const isClickOnToggle = navToggle.contains(e.target);
  
  if (!isClickInsideNav && !isClickOnToggle && mainNav.classList.contains('active')) {
    navToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('active');
  }
});

// Close nav when clicking a link
const navLinks = mainNav.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('active');
  });
});

// Close nav on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mainNav.classList.contains('active')) {
    navToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('active');
    navToggle.focus();
  }
});
