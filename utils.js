const random = (num) => Math.ceil(Math.random() * num);

export const createClickCounter = (limit, btn) => {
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

export default random;
