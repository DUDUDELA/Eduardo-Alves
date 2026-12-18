const depthStage = document.querySelector('.depth-stage');
const depthToggle = document.querySelector('.depth-toggle');

if (depthStage && depthToggle) {
  const depthText = depthToggle.querySelector('.depth-toggle-text');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let changedByVisitor = false;

  function setDepth(enabled) {
    depthStage.classList.toggle('is-3d', enabled);
    depthToggle.setAttribute('aria-pressed', String(enabled));
    depthText.textContent = enabled ? 'Voltar à visão 2D' : 'Ativar visão 3D';
  }

  depthToggle.addEventListener('click', () => {
    changedByVisitor = true;
    setDepth(!depthStage.classList.contains('is-3d'));
  });

  if (!prefersReducedMotion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        window.setTimeout(() => {
          if (!changedByVisitor) setDepth(true);
        }, 350);
      }
    }, { threshold: 0.45 });
    observer.observe(depthStage);
  }
}
