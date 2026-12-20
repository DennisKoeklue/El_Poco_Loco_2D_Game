class Cloud extends moveableObject {

    y = 20;
    width = 500;
    height = 250;

    constructor() {
        super().loadImage('./img/5_background/layers/4_clouds/1.png')

        // ist eine Zufällige zahl wo die chicken sich in der x achse sind
        this.x = Math.random() * 500;
        this.animate();

    }

    animate() {
        setInterval(() => {
            this.moveLeft();
        }, 1000 / 60)
    }
}