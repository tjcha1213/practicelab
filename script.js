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

const pathwayDetails = {
  permission: '<b>Permission:</b> legal eligibility is necessary, but it does not address whether qualifications can be used.',
  recognition: '<b>Recognition barrier:</b> documents, information, affordability, and assessment capacity can stop legal permission from becoming a usable opportunity.',
  hiring: '<b>Hiring access:</b> recognized qualifications still meet employer practices, discrimination, and limited vacancies.',
  work: '<b>Decent work:</b> employment must also provide fair conditions, protection, and meaningful choice.'
};

const pathDetail = document.querySelector('#path-detail');
document.querySelectorAll('[data-path-step]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-path-step]').forEach((step) => {
      step.classList.remove('is-active');
      step.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('is-active');
    button.setAttribute('aria-pressed', 'true');
    pathDetail.innerHTML = pathwayDetails[button.dataset.pathStep];
  });
});

const phaseDetails = {
  listen: 'Proceed only if consultations confirm a documented recognition barrier and a willing host-government partner.',
  scope: 'Proceed only with a realistic qualification category, transparent criteria, delivery capacity, and committed funding.',
  agree: 'Open intake only after responsibilities, safeguards, baseline measures, and follow-up arrangements are secured.'
};

const phaseDetail = document.querySelector('#phase-detail b');
document.querySelectorAll('[data-phase]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-phase]').forEach((phase) => {
      phase.classList.remove('is-active');
      phase.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('is-active');
    button.setAttribute('aria-pressed', 'true');
    phaseDetail.textContent = phaseDetails[button.dataset.phase];
  });
});

document.querySelectorAll('[data-tradeoff]').forEach((button) => {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.querySelector('small').textContent = expanded ? 'Reveal response' : 'Hide response';
  });
});

const initialIndex = panels.findIndex((panel) => `#${panel.id}` === window.location.hash);
if (initialIndex > 0) panels[initialIndex].scrollIntoView({ block: 'start' });
updateDeck(initialIndex >= 0 ? initialIndex : 0);
