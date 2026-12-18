const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reduceMotion.matches) {
  document.documentElement.classList.add('motion-ready');

  const revealItems = document.querySelectorAll(
    '.section-head, .problem-grid article, .offer-grid article, .segment-list article, .project, .founder-image, .founder-copy, .process-grid li, .content-grid article, .faq details, .contact .split > div'
  );

  revealItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.setProperty('--reveal-delay', `${index % 3 * 80}ms`);
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const hero = document.querySelector('.hero');
  const progress = document.querySelector('.scroll-progress');
  let scrollFrame = 0;
  if (hero || progress) {
    window.addEventListener('scroll', () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        if (hero) hero.style.setProperty('--hero-shift', `${Math.min(window.scrollY * 0.12, 70)}px`);
        if (progress) {
          const available = document.documentElement.scrollHeight - window.innerHeight;
          progress.style.transform = `scaleX(${available > 0 ? Math.min(window.scrollY / available, 1) : 0})`;
        }
        scrollFrame = 0;
      });
    }, { passive: true });
  }

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const card = document.querySelector('.hero-video');
    if (card) {
      let frame = 0;
      card.addEventListener('pointermove', (event) => {
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
          card.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`);
          frame = 0;
        });
      });
      card.addEventListener('pointerleave', () => {
        if (frame) cancelAnimationFrame(frame);
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    }
  }
}
