import Pokemon from './pokemon.js';
import random, { createClickCounter } from './utils.js';
import { generateLog, renderLog } from './logs.js';
import { pokemons } from './pokemons.js';

const $control = document.querySelector('.control');

const clearButtons = () => {
    const allButtons = document.querySelectorAll('.control .button');
    allButtons.forEach(($item) => $item.remove());
};

const pickRandomPokemon = (excludeName) => {
    const pool = excludeName
        ? pokemons.filter((item) => item.name !== excludeName)
        : pokemons;
    return pool[random(pool.length - 1)];
};

class Game {
    startGame = () => {
        clearButtons();
        this.player1 = new Pokemon({
            ...pickRandomPokemon(),
            selectors: 'player1',
        });
        this.spawnEnemy();
        this.renderAttackButtons();
    };

    spawnEnemy = () => {
        this.player2 = new Pokemon({
            ...pickRandomPokemon(this.player1.name),
            selectors: 'player2',
        });
    };

    showRestartButton = () => {
        clearButtons();
        const $btn = document.createElement('button');
        $btn.classList.add('button');
        $btn.innerText = 'Почати знову';
        $btn.addEventListener('click', this.startGame);
        $control.appendChild($btn);
    };

    enemyAttack = () => {
        const { player1, player2 } = this;
        const firstAttack = player2.attacks[0];
        const damage = random(firstAttack.maxDamage, firstAttack.minDamage);

        player1.changeHP(damage, (count) => {
            renderLog(generateLog(player1, player2, count));
            if (player1.hp.current === 0) {
                alert(`Бідний ${player1.name} програв бій!`);
                this.showRestartButton();
            }
        });
    };

    renderAttackButtons = () => {
        this.player1.attacks.forEach((item) => {
            const $btn = document.createElement('button');
            $btn.classList.add('button');
            $btn.innerText = item.name;
            const btnCount = createClickCounter(item.maxCount, $btn);

            $btn.addEventListener('click', () => {
                if (!btnCount()) {
                    return;
                }
                const damage = random(item.maxDamage, item.minDamage);
                this.player2.changeHP(damage, (count) => {
                    renderLog(generateLog(this.player2, this.player1, count));
                    if (this.player2.hp.current === 0) {
                        alert(`${this.player2.name} переможений! З'являється новий суперник.`);
                        this.spawnEnemy();
                        return;
                    }
                    this.enemyAttack();
                });
            });

            $control.appendChild($btn);
        });
    };
}

const game = new Game();
game.startGame();
