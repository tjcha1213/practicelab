const panels = [...document.querySelectorAll('.panel')];
const header = document.querySelector('.deck-header');
const progressBar = document.querySelector('#progress-bar');
const dialLinks = [...document.querySelectorAll('[data-dial-index]')];

let activeIndex = 0;

function updateDeck(index) {
  activeIndex = Math.max(0, Math.min(index, panels.length - 1));
  const panel = panels[activeIndex];
  progressBar.style.width = `${((activeIndex + 1) / panels.length) * 100}%`;
  header.classList.toggle('is-dark', panel.classList.contains('panel--ink') || panel.classList.contains('panel--blue'));
  dialLinks.forEach((link, linkIndex) => {
    if (linkIndex === activeIndex) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function goTo(index) {
  panels[Math.max(0, Math.min(index, panels.length - 1))].scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('keydown', (event) => {
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(event.key)) {
    event.preventDefault();
    const targetIndex = Math.min(activeIndex + 1, panels.length - 1);
    goTo(targetIndex);
    dialLinks[targetIndex].focus({ preventScroll: true });
  }
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) {
    event.preventDefault();
    const targetIndex = Math.max(activeIndex - 1, 0);
    goTo(targetIndex);
    dialLinks[targetIndex].focus({ preventScroll: true });
  }
  if (event.key === 'Home') goTo(0);
  if (event.key === 'End') goTo(panels.length - 1);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      updateDeck(panels.indexOf(entry.target));
      history.replaceState(null, '', `#${entry.target.id}`);
    }
  });
}, { threshold: 0.35 });

panels.forEach((panel) => observer.observe(panel));

document.querySelectorAll('[data-path-step]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-path-step]').forEach((step) => {
      step.classList.remove('is-active');
      step.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('is-active');
    button.setAttribute('aria-pressed', 'true');
  });
});

const hoverCapable = window.matchMedia('(hover: hover) and (pointer: fine)');
const disclosureSelector = '[data-recommendation], [data-implementation], [data-tradeoff], [data-outcome]';

function createDisclosureGroup(selector) {
  const cards = [...document.querySelectorAll(selector)];

  function setOpen(card, open) {
    card.classList.toggle('is-active', open);
    card.setAttribute('aria-expanded', String(open));
    document.querySelector(`#${card.getAttribute('aria-controls')}`).hidden = !open;
  }

  function closeAll(except = null) {
    cards.forEach((card) => setOpen(card, card === except));
  }

  cards.forEach((card) => {
    card.addEventListener('pointerenter', () => {
      if (hoverCapable.matches) closeAll(card);
    });
    card.addEventListener('pointerleave', () => {
      if (hoverCapable.matches) setOpen(card, false);
    });
    card.addEventListener('focus', () => {
      if (hoverCapable.matches) closeAll(card);
    });
    card.addEventListener('blur', () => {
      if (hoverCapable.matches) setOpen(card, false);
    });
    card.addEventListener('click', () => {
      if (hoverCapable.matches) return;
      const shouldOpen = card.getAttribute('aria-expanded') !== 'true';
      closeAll(shouldOpen ? card : null);
    });
  });

  return { closeAll };
}

const disclosureGroups = [
  createDisclosureGroup('[data-recommendation]'),
  createDisclosureGroup('[data-implementation]'),
  createDisclosureGroup('[data-tradeoff]'),
  createDisclosureGroup('[data-outcome]')
];

document.addEventListener('click', (event) => {
  if (hoverCapable.matches || event.target.closest(disclosureSelector)) return;
  disclosureGroups.forEach((group) => group.closeAll());
});

const initialIndex = panels.findIndex((panel) => `#${panel.id}` === window.location.hash);
if (initialIndex > 0) panels[initialIndex].scrollIntoView({ block: 'start' });
updateDeck(initialIndex >= 0 ? initialIndex : 0);
