const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuToggle.textContent = open ? '×' : '☰';
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));
}
const roles = ['Full Stack Developer', 'Web Developer', 'Problem Solver'];
const typing = document.getElementById('typing');
let roleIndex = 0;
if (typing) setInterval(() => { roleIndex = (roleIndex + 1) % roles.length; typing.textContent = roles[roleIndex]; }, 2400);
const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.reveal').forEach(el => revealObserver ? revealObserver.observe(el) : el.classList.add('visible'));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const contactForm = document.getElementById('contactForm');
if (contactForm) contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  document.getElementById('formStatus').textContent = 'Opening your email app to send this message…';
  window.location.href = `mailto:varshasunitha2910@gmail.com?subject=${subject}&body=${body}`;
});

// Open the Java GitHub project when the project card itself is clicked/tapped.
document.querySelectorAll('.project-link-card[data-project-url]').forEach(card => {
  card.addEventListener('click', event => {
    if (event.target.closest('a, button')) return;
    window.open(card.dataset.projectUrl, '_blank', 'noopener,noreferrer');
  });
  card.addEventListener('keydown', event => {
    if (event.target !== card) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      window.open(card.dataset.projectUrl, '_blank', 'noopener,noreferrer');
    }
  });
});


// Navigate horizontally to the selected portfolio panel.
const portfolioMain = document.querySelector('main');
document.querySelectorAll('.nav-links a[href^="#"], .logo[href^="#"], .hero-buttons a[href^="#"], .goal-card a[href^="#"], .back-top[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target || !portfolioMain || !target.matches('main > section')) return;
    event.preventDefault();
    portfolioMain.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    history.replaceState(null, '', link.getAttribute('href'));
  });
});

// A small swipe cue; it disappears after the visitor starts navigating.
const swipeHint = document.createElement('div');
swipeHint.className = 'horizontal-hint';
swipeHint.setAttribute('aria-hidden', 'true');
swipeHint.textContent = 'Swipe / scroll →';
document.body.appendChild(swipeHint);
if (portfolioMain) {
  portfolioMain.addEventListener('scroll', () => {
    swipeHint.style.opacity = portfolioMain.scrollLeft > 20 ? '0.65' : '1';
  }, { passive: true });
}
