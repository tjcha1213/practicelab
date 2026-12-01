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

const recommendationCards = [...document.querySelectorAll('[data-recommendation]')];

function showRecommendation(card) {
  recommendationCards.forEach((item) => {
    const isActive = item === card;
    item.classList.toggle('is-active', isActive);
    item.setAttribute('aria-expanded', String(isActive));
    document.querySelector(`#${item.getAttribute('aria-controls')}`).hidden = !isActive;
  });
}

function hideRecommendation(card) {
  card.classList.remove('is-active');
  card.setAttribute('aria-expanded', 'false');
  document.querySelector(`#${card.getAttribute('aria-controls')}`).hidden = true;
}

recommendationCards.forEach((card) => {
  card.addEventListener('pointerenter', () => showRecommendation(card));
  card.addEventListener('pointerleave', () => hideRecommendation(card));
  card.addEventListener('focus', () => showRecommendation(card));
  card.addEventListener('blur', () => hideRecommendation(card));
  card.addEventListener('click', () => showRecommendation(card));
});

const implementationCards = [...document.querySelectorAll('[data-implementation]')];

function showImplementation(card) {
  implementationCards.forEach((item) => {
    const isActive = item === card;
    item.classList.toggle('is-active', isActive);
    item.setAttribute('aria-expanded', String(isActive));
    document.querySelector(`#${item.getAttribute('aria-controls')}`).hidden = !isActive;
  });
}

function hideImplementation(card) {
  card.classList.remove('is-active');
  card.setAttribute('aria-expanded', 'false');
  document.querySelector(`#${card.getAttribute('aria-controls')}`).hidden = true;
}

implementationCards.forEach((card) => {
  card.addEventListener('pointerenter', () => showImplementation(card));
  card.addEventListener('pointerleave', () => hideImplementation(card));
  card.addEventListener('focus', () => showImplementation(card));
  card.addEventListener('blur', () => hideImplementation(card));
  card.addEventListener('click', () => showImplementation(card));
});

const tradeoffCards = [...document.querySelectorAll('[data-tradeoff]')];

function showTradeoff(card) {
  tradeoffCards.forEach((item) => {
    const isActive = item === card;
    item.setAttribute('aria-expanded', String(isActive));
    document.querySelector(`#${item.getAttribute('aria-controls')}`).hidden = !isActive;
  });
}

function hideTradeoff(card) {
  card.setAttribute('aria-expanded', 'false');
  document.querySelector(`#${card.getAttribute('aria-controls')}`).hidden = true;
}

tradeoffCards.forEach((card) => {
  card.addEventListener('pointerenter', () => showTradeoff(card));
  card.addEventListener('pointerleave', () => hideTradeoff(card));
  card.addEventListener('focus', () => showTradeoff(card));
  card.addEventListener('blur', () => hideTradeoff(card));
  card.addEventListener('click', () => showTradeoff(card));
});

const outcomeCards = [...document.querySelectorAll('[data-outcome]')];

function showOutcome(card) {
  outcomeCards.forEach((item) => {
    const isActive = item === card;
    item.setAttribute('aria-expanded', String(isActive));
    document.querySelector(`#${item.getAttribute('aria-controls')}`).hidden = !isActive;
  });
}

function hideOutcome(card) {
  card.setAttribute('aria-expanded', 'false');
  document.querySelector(`#${card.getAttribute('aria-controls')}`).hidden = true;
}

outcomeCards.forEach((card) => {
  card.addEventListener('pointerenter', () => showOutcome(card));
  card.addEventListener('pointerleave', () => hideOutcome(card));
  card.addEventListener('focus', () => showOutcome(card));
  card.addEventListener('blur', () => hideOutcome(card));
  card.addEventListener('click', () => showOutcome(card));
});

const initialIndex = panels.findIndex((panel) => `#${panel.id}` === window.location.hash);
if (initialIndex > 0) panels[initialIndex].scrollIntoView({ block: 'start' });
updateDeck(initialIndex >= 0 ? initialIndex : 0);
