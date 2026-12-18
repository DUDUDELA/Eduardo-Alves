const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const projectList = document.querySelector('.project-list');
const projectCards = projectList ? [...projectList.querySelectorAll('.project')] : [];
if (projectList && projectCards.length > 1) {
  const controls = document.querySelector('.project-controls');
  const counter = controls.querySelector('b');
  let active = 0;
  let carouselFrame = 0;
  document.documentElement.classList.add('project-carousel-ready');
  const updateActive = () => {
    const center = projectList.getBoundingClientRect().left + projectList.clientWidth / 2;
    let closest = Infinity;
    projectCards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < closest) { closest = distance; active = index; }
    });
    projectCards.forEach((card, index) => card.classList.toggle('is-active', index === active));
    counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(projectCards.length).padStart(2, '0')}`;
    controls.querySelector('.project-prev').disabled = active === 0;
    controls.querySelector('.project-next').disabled = active === projectCards.length - 1;
    carouselFrame = 0;
  };
  const goTo = (index) => {
    const card = projectCards[Math.max(0, Math.min(index, projectCards.length - 1))];
    const left = card.offsetLeft - (projectList.clientWidth - card.offsetWidth) / 2;
    projectList.scrollTo({ left, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  };
  controls.querySelector('.project-prev').addEventListener('click', () => goTo(active - 1));
  controls.querySelector('.project-next').addEventListener('click', () => goTo(active + 1));
  projectList.addEventListener('scroll', () => {
    if (!carouselFrame) carouselFrame = requestAnimationFrame(updateActive);
  }, { passive: true });
  window.addEventListener('resize', updateActive, { passive: true });
  updateActive();
}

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

  const wordParts = [...document.querySelectorAll('[data-scramble]')];
  const brandReveal = document.querySelector('.brand-reveal');
  if (brandReveal && wordParts.length) {
    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      const glyphs = 'EA/<>01';
      const start = performance.now();
      const duration = 700;
      const frame = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        wordParts.forEach((part) => {
          const target = part.dataset.scramble;
          const fixed = Math.floor(target.length * progress);
          part.textContent = target.split('').map((character, index) => index < fixed || character === ' ' ? character : glyphs[Math.floor(Math.random() * glyphs.length)]).join('');
        });
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    if ('IntersectionObserver' in window) {
      const brandObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) { play(); brandObserver.disconnect(); }
      }, { threshold: 0.65 });
      brandObserver.observe(brandReveal);
    } else play();
  }
}
