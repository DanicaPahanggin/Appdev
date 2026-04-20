document.addEventListener('DOMContentLoaded', function () {
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach((el, index) => {
    const delay = parseFloat(getComputedStyle(el).animationDelay) || 0;
    el.style.animationDelay = `${delay}s`;
  });

  const header = document.querySelector('.topbar');
  const navToggle = document.getElementById('navToggle');

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    header.classList.toggle('nav-open');
  });

  const stepCards = document.querySelectorAll('.how-step-cards .step-card');
  const previews = document.querySelectorAll('.how-preview-stack .how-preview');
  const howSteps = document.querySelectorAll('.how-steps .how-step');

  const setActiveStep = (step) => {
    // toggle legacy image previews if present (keeps backward compatibility)
    previews.forEach((preview) => {
      preview.classList.toggle('active', preview.dataset.step === step);
    });

    // toggle textual how steps
    howSteps.forEach((hs) => {
      hs.classList.toggle('active', hs.dataset.step === step);
    });

    stepCards.forEach((card) => {
      card.classList.toggle('active', card.dataset.step === step);
    });
  };

  stepCards.forEach((card) => {
    const step = card.dataset.step;
    card.addEventListener('mouseenter', () => setActiveStep(step));
    card.addEventListener('focus', () => setActiveStep(step));
  });

  setActiveStep('1');

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
});
