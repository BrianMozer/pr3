import Pokemon from './pokemon.js';
import random, { createClickCounter } from './utils.js';
import { generateLog, renderLog } from './logs.js';

const $btnKick = document.getElementById('btn-kick');
const $btnSpecial = document.getElementById('btn-special');

const player1 = new Pokemon({
    name: 'Pikachu',
    type: 'electric',
    hp: 100,
    selectors: 'character',
});

const player2 = new Pokemon({
    name: 'Charmander',
    type: 'fire',
    hp: 100,
    selectors: 'enemy',
});

const disableButtons = () => {
    $btnKick.disabled = true;
    $btnSpecial.disabled = true;
};

const makeAttack = (targets, maxDamage) => {
    for (const target of targets) {
        if (player1.hp.current === 0 || player2.hp.current === 0) {
            return;
        }
        const opponent = target === player2 ? player1 : player2;
        target.changeHP(random(maxDamage), (count) => {
            renderLog(generateLog(target, opponent, count));

            if (target.hp.current === 0) {
                disableButtons();
                alert(`Бідний ${target.name} програв бій!`);
            }
        });
    }
};

const kickCount = createClickCounter(7, $btnKick);
const specialCount = createClickCounter(7, $btnSpecial);

$btnKick.addEventListener('click', () => {
    if (kickCount()) {
        makeAttack([player1, player2], 20);
    }
});

$btnSpecial.addEventListener('click', () => {
    if (specialCount()) {
        makeAttack([player2], 40);
    }
});
