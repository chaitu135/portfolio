// Portfolio Interactions
// - Theme toggle (persisted)
// - Mobile nav
// - Typing effect
// - Scroll reveal
// - Smooth scroll & sticky header helpers
// - Back-to-top button
// - Parallax background
// - Loader hide

(function () {
  const root = document.documentElement;

  // Loader
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) setTimeout(() => loader.classList.add('hidden'), 300);
  });

  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme management
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

  function renderThemeIcon() {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    themeToggle.innerHTML = theme === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
  }
  if (themeToggle) {
    renderThemeIcon();
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      renderThemeIcon();
    });
  }

  // Mobile nav
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');
  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Smooth scroll for same-page links
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 70; // offset for sticky header
    window.scrollTo({ top: y, behavior: 'smooth' });
    history.pushState(null, '', `#${targetId}`);
  });

  // Typing effect in hero
  const typingEl = document.querySelector('.typing');
  const phrases = [
    'Frontend Developer',
    'UI/UX Designer',
    'Building delightful web experiences',
  ];
  let pi = 0, ci = 0, deleting = false;
  function typeLoop() {
    if (!typingEl) return;
    const current = phrases[pi % phrases.length];
    if (!deleting) {
      typingEl.textContent = current.slice(0, ci++);
      if (ci > current.length + 12) deleting = true; // pause
    } else {
      typingEl.textContent = current.slice(0, ci--);
      if (ci <= 0) { deleting = false; pi++; }
    }
    const delay = deleting ? 60 : 100;
    setTimeout(typeLoop, delay);
  }
  setTimeout(typeLoop, 900);

  // Scroll reveal using IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  revealEls.forEach(el => io.observe(el));

  // Back to top button
  const toTop = document.getElementById('to-top');
  if (toTop) {
    window.addEventListener('scroll', () => {
      const show = window.scrollY > 600;
      toTop.classList.toggle('show', show);
    });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Parallax effect on hero background
  const parallax = document.querySelector('.parallax-bg');
  window.addEventListener('scroll', () => {
    if (!parallax) return;
    const offset = window.scrollY * 0.3;
    parallax.style.transform = `translateY(${offset}px)`;
  });

  // Basic contact form handler (no backend) - replace with real endpoint
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());

      // Simulate async send
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.disabled = true; btn.textContent = 'Sending...';
      try {
        await new Promise(r => setTimeout(r, 1000));
        alert('Thanks! Your message has been recorded locally.\nReplace the handler with your backend endpoint.');
        form.reset();
      } catch (err) {
        alert('Something went wrong. Please try again.');
      } finally {
        btn.disabled = false; btn.textContent = original;
      }

      // Example: send to an external service
      // await fetch('YOUR_ENDPOINT', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    });
  }
})();
