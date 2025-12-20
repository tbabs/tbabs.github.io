const peopleInput = document.getElementById('people');
const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');
const drnick = document.getElementById('drnick');
const waterEl = document.getElementById('waterMark');
const scoopsEl = document.getElementById('scoops');
const toggleNickBtn = document.getElementById('toggle-nick');
const presetButtons = document.querySelectorAll('[data-preset]');

function compute() {
  const people = Math.max(1, parseInt(peopleInput.value || '1', 10));
  const nick = drnick.checked;
  const totalCups = people + (nick ? 0.5 : 0);
  const waterMark = Math.round(totalCups * 2);
  const scoops = (people * 2) + (nick ? 1 : 0);

  waterEl.textContent = waterMark;
  scoopsEl.textContent = scoops;
}

minusBtn.onclick = () => { peopleInput.value = Math.max(1, peopleInput.value - 1); compute(); };
plusBtn.onclick = () => { peopleInput.value = Number(peopleInput.value) + 1; compute(); };
peopleInput.oninput = compute;
drnick.onchange = compute;
toggleNickBtn.onclick = () => { drnick.checked = !drnick.checked; compute(); };
presetButtons.forEach(b => b.onclick = () => { peopleInput.value = b.dataset.preset; compute(); });

compute();
