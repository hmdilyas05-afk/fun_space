'use strict';

const form = document.querySelector('#activity-form');
const activityField = document.querySelector('#activity');
const activityDescription = document.querySelector('#activity-description');
const slotField = document.querySelector('#slot');
const message = document.querySelector('#form-message');
const result = document.querySelector('#result');
const resetButton = document.querySelector('#reset-button');
const discoverLinks = document.querySelectorAll('.discover-link');

const descriptions = {
  'Waterball': 'Jouez en équipe et surmontez les obstacles.',
  'Laser Range': 'Visez et relevez des défis sur cibles interactives.'
};

function updateActivityDescription() {
  activityDescription.textContent =
    descriptions[activityField.value] || 'Sélectionnez une activité.';
}

discoverLinks.forEach((link) => {
  link.addEventListener('click', () => {
    activityField.value = link.dataset.activity;
    updateActivityDescription();
    message.textContent = 'Activité sélectionnée. Choisissez une durée et un créneau.';
    message.classList.remove('error');
    result.hidden = true;
  });
});

activityField.addEventListener('change', updateActivityDescription);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const activity = activityField.value;
  const duration = form.querySelector('input[name="duration"]:checked');
  const slot = slotField.value;

  if (!activity || !duration || !slot) {
    const missing = [];
    if (!activity) missing.push('une activité');
    if (!duration) missing.push('une durée');
    if (!slot) missing.push('un créneau');
    message.textContent = `Il manque ${missing.join(', ')}. Complétez les choix.`;
    message.classList.add('error');
    result.hidden = true;
    return;
  }

  message.textContent = 'Récapitulatif affiché.';
  message.classList.remove('error');
  document.querySelector('#result-activity').textContent = activity;
  document.querySelector('#result-duration').textContent = duration.value;
  document.querySelector('#result-slot').textContent = slot;
  result.hidden = false;
});

resetButton.addEventListener('click', () => {
  form.reset();
  updateActivityDescription();
  result.hidden = true;
  message.textContent = 'Complétez les trois choix pour continuer.';
  message.classList.remove('error');
  activityField.focus();
});
