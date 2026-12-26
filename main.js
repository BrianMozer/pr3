const $btnKick = document.getElementById("btn-kick");
const $btnSpecial = document.getElementById("btn-special");

const character = {
  name: "Pikachu",
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById("health-character"),
  elProgressbar: document.getElementById("progressbar-character"),
};

const enemy = {
  name: "Charmander",
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById("health-enemy"),
  elProgressbar: document.getElementById("progressbar-enemy"),
};

function random(num) {
  return Math.ceil(Math.random() * num);
}

function renderHPLife(person) {
  person.elHP.innerText = person.damageHP + " / " + person.defaultHP;
}

function renderProgressbarHP(person) {
  const percent = (person.damageHP / person.defaultHP) * 100;
  person.elProgressbar.style.width = percent + "%";
  person.elProgressbar.classList.remove("low", "critical");

  if (percent <= 20) {
    person.elProgressbar.classList.add("critical");
  } else if (percent <= 60) {
    person.elProgressbar.classList.add("low");
  }
}

function renderHP(person) {
  renderHPLife(person);
  renderProgressbarHP(person);
}

function disableButtons() {
  $btnKick.disabled = true;
  $btnSpecial.disabled = true;
}

function changeHP(count, person) {
  if (person.damageHP <= count) {
    person.damageHP = 0;
    renderHP(person);
    disableButtons();
    alert("Бідний " + person.name + " програв бій!");
    return;
  }

  person.damageHP -= count;
  renderHP(person);
}

function makeAttack(targets, maxDamage) {
  for (let i = 0; i < targets.length; i++) {
    if (character.damageHP === 0 || enemy.damageHP === 0) {
      return;
    }
    changeHP(random(maxDamage), targets[i]);
  }
}

$btnKick.addEventListener("click", function () {
  makeAttack([character, enemy], 20);
});

$btnSpecial.addEventListener("click", function () {
  makeAttack([enemy], 40);
});

function init() {
  renderHP(character);
  renderHP(enemy);
}

init();
