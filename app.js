let deferredPrompt;
const peopleInput = document.getElementById('people');
const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');
const drnick = document.getElementById('drnick');
const waterEl = document.getElementById('waterMark');
const scoopsEl = document.getElementById('scoops');
const cupsEl = document.getElementById('totalCups');
const installBtn = document.getElementById('installBtn');
const toggleNickBtn = document.getElementById('toggle-nick');
const presetButtons = document.querySelectorAll('[data-preset]');

function compute() {
  const people = Math.max(1, parseInt(peopleInput.value || '1', 10));
  const nick = drnick.checked;
  const totalCups = people + (nick ? 0.5 : 0);
  const waterMark = Math.round(totalCups * 2);
  const scoops = people + 1;

  cupsEl.textContent = totalCups.toFixed(1);
  waterEl.textContent = waterMark.toString();
  scoopsEl.textContent = scoops.toString();

  // tiny highlight animation
  waterEl.parentElement.classList.add('pulse');
  setTimeout(() => waterEl.parentElement.classList.remove('pulse'), 180);
}

// quick CSS pulse via JS-injected style
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `.pulse{outline:2px solid #34d399; border-radius:12px;}`;
document.head.appendChild(pulseStyle);

minusBtn.addEventListener('click', () => { peopleInput.value = Math.max(1, (parseInt(peopleInput.value || '1',10)-1)); compute(); });
plusBtn.addEventListener('click', () => { peopleInput.value = Math.max(1, (parseInt(peopleInput.value || '1',10)+1)); compute(); });
peopleInput.addEventListener('input', compute);
drnick.addEventListener('change', compute);
toggleNickBtn.addEventListener('click', () => { drnick.checked = !drnick.checked; compute(); });
presetButtons.forEach(btn => btn.addEventListener('click', () => {
  const n = parseInt(btn.dataset.preset, 10);
  peopleInput.value = n; compute();
}));

// PWA install prompt
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

// Persist simple state
function loadState() {
  const s = JSON.parse(localStorage.getItem('coffee-state') || '{}');
  if (s.people) peopleInput.value = s.people;
  if (s.drnick !== undefined) drnick.checked = !!s.drnick;
}
function saveState() {
  const state = { people: parseInt(peopleInput.value || '1',10), drnick: drnick.checked };
  localStorage.setItem('coffee-state', JSON.stringify(state));
}
['input','change','click'].forEach(evt => {
  document.body.addEventListener(evt, saveState, { capture: true });
});

loadState();
compute();
