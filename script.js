// inline script #2
// Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    nav.style.background = window.scrollY > 50
      ? 'rgba(13,27,42,0.99)'
      : 'rgba(13,27,42,0.97)';
  });

  // Progress bar animation on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.prog-fill').forEach(bar => {
          const w = bar.style.width;
          bar.style.width = '0';
          setTimeout(() => { bar.style.transition = 'width 1.2s ease'; bar.style.width = w; }, 100);
        });
      }
    });
  }, { threshold: 0.3 });

  const hero = document.getElementById('hero');
  if (hero) observer.observe(hero);
