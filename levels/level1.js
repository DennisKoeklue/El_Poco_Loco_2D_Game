
function createBackground() {
    let backgroundObjects = [];

    for (let i = 0; i < 5; i++) {

        let x = (i - 1) * 719;
        let imageNumber = (i % 2) + 1;

        backgroundObjects.push(
            new BackgroundObject('./img/5_background/layers/air.png', x),

            new BackgroundObject(`./img/5_background/layers/3_third_layer/${imageNumber}.png`, x),

            new BackgroundObject(`./img/5_background/layers/2_second_layer/${imageNumber}.png`, x),

            new BackgroundObject(`./img/5_background/layers/1_first_layer/${imageNumber}.png`, x)
        );
    }

    return backgroundObjects;
}

function createCoins(amount) {
    let coins = [];

    for (let i = 0; i < amount; i++) {
        let x = 200 + Math.random() * 2000;
        let y = 200 + Math.random() * 100;

        coins.push(new Coins(x, y));
    }

    return coins;
}

const level1 = new Level(
    [
        new chicken(),
        new chicken(),
        new chicken(),
        new Endboss()
    ],
    [
        new Cloud(),
        new Cloud(),
        new Cloud()
    ],
    createBackground(),
    createCoins(20)
);