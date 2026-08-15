/* Hezta Kidszone — Interactions & Animations */
(function () {
  'use strict';

  // Preloader
  window.addEventListener('load', () => {
    const p = document.querySelector('.preloader');
    if (p) setTimeout(() => p.classList.add('hidden'), 400);
  });

  // Sticky header
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const list = document.querySelector('.nav-list');
  if (toggle && list) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      list.classList.toggle('open');
    });
    list.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open');
      list.classList.remove('open');
    }));
  }

  // Scroll reveal
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => el.classList.add('in'));
  }

  // Scroll-to-top
  const top = document.querySelector('.scrolltop');
  if (top) {
    window.addEventListener('scroll', () => {
      top.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Animated counters
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const dur = 1600;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = target.toLocaleString() + suffix;
        };
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => co.observe(c));
  }

  // Subtle parallax on hero
  const heroMedia = document.querySelector('.hero-media-img');
  if (heroMedia && window.matchMedia('(min-width: 761px)').matches) {
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 400);
      heroMedia.style.transform = `rotate(2deg) translateY(${y * -0.05}px)`;
    }, { passive: true });
  }

  // Form submission UX
  document.querySelectorAll('form[data-form]').forEach(f => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = f.querySelector('button[type="submit"]');
      const old = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Sent ✓';
        btn.style.background = '#25D366';
        f.reset();
        setTimeout(() => { btn.textContent = old; btn.disabled = false; btn.style.background = ''; }, 2400);
      }, 1200);
    });
  });

})();
