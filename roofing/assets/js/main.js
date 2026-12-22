document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.querySelector('#primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hero background video playlist cycling
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo && heroVideo.dataset.playlist) {
    try {
      const playlist = JSON.parse(heroVideo.dataset.playlist);
      if (Array.isArray(playlist) && playlist.length > 1) {
        let currentIndex = 0;
        heroVideo.addEventListener('ended', () => {
          currentIndex = (currentIndex + 1) % playlist.length;
          heroVideo.src = playlist[currentIndex];
          heroVideo.load();
          heroVideo.play().catch(() => {});
        });
      }
    } catch {
      // Ignore invalid playlist JSON
    }
  }

  // Scroll reveal animation
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
});
