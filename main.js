const $btnKick = document.getElementById('btn-kick');
const $btnSpecial = document.getElementById('btn-special');
const $logs = document.querySelector('#logs');

const random = (num) => Math.ceil(Math.random() * num);

function renderHPLife() {
    const {
        hp: { current, total },
        elHP,
    } = this;
    elHP.innerText = `${current} / ${total}`;
}

function renderProgressbarHP() {
    const {
        hp: { current, total },
        elProgressbar,
    } = this;
    const percent = (current / total) * 100;
    elProgressbar.style.width = `${percent}%`;
    elProgressbar.classList.remove('low', 'critical');

    if (percent <= 20) {
        elProgressbar.classList.add('critical');
    } else if (percent <= 60) {
        elProgressbar.classList.add('low');
    }
}

function renderHP() {
    this.renderHPLife();
    this.renderProgressbarHP();
}

const disableButtons = () => {
    $btnKick.disabled = true;
    $btnSpecial.disabled = true;
};

const renderLog = (text) => {
    const $p = document.createElement('p');
    $p.innerText = text;
    $logs.insertBefore($p, $logs.children[0]);
};

const generateLog = (firstPerson, secondPerson, count) => {
    const {
        name: firstName,
        hp: { current, total },
    } = firstPerson;
    const { name: secondName } = secondPerson;

    const logs = [
        `${firstName} згадав щось важливе, але несподівано ${secondName}, не пам'ятаючи себе від переляку, вдарив у передпліччя ворога.`,
        `${firstName} поперхнувся, і за це ${secondName} з переляку завдав прямого удару коліном у лоб ворога.`,
        `${firstName} забувся, але в цей час нахабний ${secondName}, ухваливши вольове рішення, нечутно підійшовши ззаду, вдарив.`,
        `${firstName} прийшов до тями, але несподівано ${secondName} випадково завдав найпотужнішого удару.`,
        `${firstName} поперхнувся, але в цей час ${secondName} неохоче розтрощив кулаком <вирізано цензурою> супротивника.`,
        `${firstName} здивувався, а ${secondName}, похитнувшись, вліпив підлого удару.`,
        `${firstName} висякався, але несподівано ${secondName} провів нищівний удар.`,
        `${firstName} похитнувся, і раптом нахабний ${secondName} безпричинно вдарив у ногу супротивника.`,
        `${firstName} засмутився, як раптом несподівано ${secondName} випадково вліпив стопою в живіт суперника.`,
        `${firstName} намагався щось сказати, але раптом несподівано ${secondName} з нудьги розбив брову супернику.`,
    ];

    return `${logs[random(logs.length) - 1]} -${count}, [${current}/${total}]`;
};

function changeHP(count) {
    const { name, hp } = this;
    const isDefeated = hp.current <= count;

    hp.current = isDefeated ? 0 : hp.current - count;
    this.renderHP();

    const log =
        this === enemy ? generateLog(this, character, count) : generateLog(this, enemy, count);
    renderLog(log);

    if (isDefeated) {
        disableButtons();
        alert(`Бідний ${name} програв бій!`);
    }
}

const character = {
    name: 'Pikachu',
    hp: {
        current: 100,
        total: 100,
    },
    elHP: document.getElementById('health-character'),
    elProgressbar: document.getElementById('progressbar-character'),
    renderHP: renderHP,
    renderHPLife: renderHPLife,
    renderProgressbarHP: renderProgressbarHP,
    changeHP: changeHP,
};

const enemy = {
    name: 'Charmander',
    hp: {
        current: 100,
        total: 100,
    },
    elHP: document.getElementById('health-enemy'),
    elProgressbar: document.getElementById('progressbar-enemy'),
    renderHP: renderHP,
    renderHPLife: renderHPLife,
    renderProgressbarHP: renderProgressbarHP,
    changeHP: changeHP,
};

const createClickCounter = (limit, btn) => {
    const label = btn.innerText;
    let clicks = 0;
    btn.innerText = `${label} (${limit})`;

    return () => {
        if (clicks >= limit) {
            return false;
        }

        clicks++;
        const left = limit - clicks;
        btn.innerText = `${label} (${left})`;
        console.log(`${label}: кліків ${clicks}, залишилось ${left}`);

        if (left === 0) {
            btn.disabled = true;
        }

        return true;
    };
};

const makeAttack = (targets, maxDamage) => {
    for (const target of targets) {
        if (character.hp.current === 0 || enemy.hp.current === 0) {
            return;
        }
        target.changeHP(random(maxDamage));
    }
};

const kickCount = createClickCounter(7, $btnKick);
const specialCount = createClickCounter(7, $btnSpecial);

$btnKick.addEventListener('click', () => {
    if (kickCount()) {
        makeAttack([character, enemy], 20);
    }
});

$btnSpecial.addEventListener('click', () => {
    if (specialCount()) {
        makeAttack([enemy], 40);
    }
});

const init = () => {
    character.renderHP();
    enemy.renderHP();
};

init();
