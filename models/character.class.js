class Character extends moveableObject {

    height = 280;
    y = 155;

    IMGAES_WALKING = [
        './img/2_character_pepe/2_walk/W-21.png',
        './img/2_character_pepe/2_walk/W-22.png',
        './img/2_character_pepe/2_walk/W-23.png',
        './img/2_character_pepe/2_walk/W-24.png',
        './img/2_character_pepe/2_walk/W-25.png',
        './img/2_character_pepe/2_walk/W-26.png'
    ];

    world;

    constructor() {
        super().loadImage('./img/2_character_pepe/1_idle/idle/I-1.png');
        this.loadImages(this.IMGAES_WALKING);

        this.animate();
    }

    // damit werden die Bilder Ausgetauscht um so eine animation darzustellen
    animate() {
        setInterval(() => {
            if (this.world.keyboard.RIGHT) {
                let i = this.currentImage % this.IMGAES_WALKING.length; // modulu "%" ist rest, let i = 5 % 6 => 0, rest 5, 6 % 6 => 1, rest 0 
                let path = this.IMGAES_WALKING[i]
                this.img = this.imageChache[path];
                this.currentImage++;
            }

        }, 100)

    }

    jump() {


    }
}