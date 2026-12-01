const panels = [...document.querySelectorAll('.panel')];
const header = document.querySelector('.deck-header');
const sectionName = document.querySelector('#section-name');
const currentSlide = document.querySelector('#current-slide');
const progressBar = document.querySelector('#progress-bar');
const previousButton = document.querySelector('#prev');
const nextButton = document.querySelector('#next');

let activeIndex = 0;

function updateDeck(index) {
  activeIndex = Math.max(0, Math.min(index, panels.length - 1));
  const panel = panels[activeIndex];
  sectionName.textContent = panel.dataset.title;
  currentSlide.textContent = String(activeIndex + 1).padStart(2, '0');
  progressBar.style.width = `${((activeIndex + 1) / panels.length) * 100}%`;
  header.classList.toggle('is-dark', panel.classList.contains('panel--ink') || panel.classList.contains('panel--blue'));
  previousButton.disabled = activeIndex === 0;
  nextButton.disabled = activeIndex === panels.length - 1;
}

function goTo(index) {
  panels[Math.max(0, Math.min(index, panels.length - 1))].scrollIntoView({ behavior: 'smooth' });
}

previousButton.addEventListener('click', () => goTo(activeIndex - 1));
nextButton.addEventListener('click', () => goTo(activeIndex + 1));

document.addEventListener('keydown', (event) => {
  if (document.querySelector('#source-dialog')?.open) return;
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(event.key)) {
    event.preventDefault();
    goTo(activeIndex + 1);
  }
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) {
    event.preventDefault();
    goTo(activeIndex - 1);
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
}, { threshold: 0.55 });

panels.forEach((panel) => observer.observe(panel));

const sourceDialog = document.querySelector('#source-dialog');
document.querySelectorAll('[data-open-sources]').forEach((button) => {
  button.addEventListener('click', () => sourceDialog.showModal());
});

sourceDialog.addEventListener('click', (event) => {
  if (event.target === sourceDialog) sourceDialog.close();
});

const initialIndex = panels.findIndex((panel) => `#${panel.id}` === window.location.hash);
updateDeck(initialIndex >= 0 ? initialIndex : 0);
