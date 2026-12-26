class Selectors {
    constructor(name) {
        this.elHP = document.getElementById(`health-${name}`);
        this.elProgressbar = document.getElementById(`progressbar-${name}`);
        this.elName = document.getElementById(`name-${name}`);
        this.elImg = document.getElementById(`img-${name}`);
    }
}

class Pokemon extends Selectors {
    constructor({ name, hp, type, selectors, attacks = [], img }) {
        super(selectors);

        this.name = name;
        this.hp = {
            current: hp,
            total: hp,
        };
        this.type = type;
        this.attacks = attacks;
        this.img = img;

        this.renderInfo();
        this.renderHP();
    }

    renderInfo = () => {
        this.elName.innerText = this.name;
        this.elImg.src = this.img;
    };

    renderHPLife = () => {
        const {
            hp: { current, total },
            elHP,
        } = this;
        elHP.innerText = `${current} / ${total}`;
    };

    renderProgressbarHP = () => {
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
    };

    renderHP = () => {
        this.renderHPLife();
        this.renderProgressbarHP();
    };

    changeHP = (count, cb) => {
        this.hp.current -= count;

        if (this.hp.current <= 0) {
            this.hp.current = 0;
        }

        this.renderHP();
        cb && cb(count);
    };
}

export default Pokemon;
