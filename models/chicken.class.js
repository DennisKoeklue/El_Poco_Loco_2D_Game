class chicken extends moveableObject {
    // das überschrieben vom moveableObject 
    y = 350;

    height = 80;
    width = 60;
    IMGAES_WALKING = [
        './img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        './img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        './img/3_enemies_chicken/chicken_normal/1_walk/3_w.png',
    ];

    constructor() {
        super().loadImage('./img/3_enemies_chicken/chicken_normal/1_walk/1_w.png')

        // ist eine Zufällige zahl wo die chicken sich in der x achse sind
        this.x = 200 + Math.random() * 500;
        this.loadImages(this.IMGAES_WALKING);

        //speed wird hier überschrieben so das jedes chicken unterschiedlich schnell ist
        this.speed = 0.15 + Math.random() * 0.25;
        this.animate();
    }

    // damit werden die Bilder Ausgetauscht um so eine animation darzustellen
    animate() {
        this.moveLeft();

        setInterval(() => {
            let i = this.currentImage % this.IMGAES_WALKING.length; // modulu "%" ist rest, let i = 5 % 6 => 0, rest 5, 6 % 6 => 1, rest 0 
            let path = this.IMGAES_WALKING[i]
            this.img = this.imageChache[path];
            this.currentImage++;
        }, 100)

    }
}