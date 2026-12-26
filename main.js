const $btnKick = document.getElementById("btn-kick");
const $btnSpecial = document.getElementById("btn-special");

function random(num) {
  return Math.ceil(Math.random() * num);
}

function renderHPLife() {
  this.elHP.innerText = this.damageHP + " / " + this.defaultHP;
}

function renderProgressbarHP() {
  const percent = (this.damageHP / this.defaultHP) * 100;
  this.elProgressbar.style.width = percent + "%";
  this.elProgressbar.classList.remove("low", "critical");

  if (percent <= 20) {
    this.elProgressbar.classList.add("critical");
  } else if (percent <= 60) {
    this.elProgressbar.classList.add("low");
  }
}

function renderHP() {
  this.renderHPLife();
  this.renderProgressbarHP();
}

function disableButtons() {
  $btnKick.disabled = true;
  $btnSpecial.disabled = true;
}

function changeHP(count) {
  if (this.damageHP <= count) {
    this.damageHP = 0;
    this.renderHP();
    disableButtons();
    alert("Бідний " + this.name + " програв бій!");
    return;
  }

  this.damageHP -= count;
  this.renderHP();
}

const character = {
  name: "Pikachu",
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById("health-character"),
  elProgressbar: document.getElementById("progressbar-character"),
  renderHP: renderHP,
  renderHPLife: renderHPLife,
  renderProgressbarHP: renderProgressbarHP,
  changeHP: changeHP,
};

const enemy = {
  name: "Charmander",
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById("health-enemy"),
  elProgressbar: document.getElementById("progressbar-enemy"),
  renderHP: renderHP,
  renderHPLife: renderHPLife,
  renderProgressbarHP: renderProgressbarHP,
  changeHP: changeHP,
};

function makeAttack(targets, maxDamage) {
  for (let i = 0; i < targets.length; i++) {
    if (character.damageHP === 0 || enemy.damageHP === 0) {
      return;
    }
    targets[i].changeHP(random(maxDamage));
  }
}

$btnKick.addEventListener("click", function () {
  makeAttack([character, enemy], 20);
});

$btnSpecial.addEventListener("click", function () {
  makeAttack([enemy], 40);
});

function init() {
  character.renderHP();
  enemy.renderHP();
}

init();
