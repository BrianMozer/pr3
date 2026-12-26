import random from './utils.js';

const $logs = document.querySelector('#logs');

export const renderLog = (text) => {
    const $p = document.createElement('p');
    $p.innerText = text;
    $logs.insertBefore($p, $logs.children[0]);
};

export const generateLog = (firstPerson, secondPerson, count) => {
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

    return `${logs[random(logs.length - 1)]} -${count}, [${current}/${total}]`;
};
