class Character extends moveableObject {

    height = 250;
    y = 180;
    
    //for test Jump
    // y = 80;

    IMGAES_WALKING = [
        './img/2_character_pepe/2_walk/W-21.png',
        './img/2_character_pepe/2_walk/W-22.png',
        './img/2_character_pepe/2_walk/W-23.png',
        './img/2_character_pepe/2_walk/W-24.png',
        './img/2_character_pepe/2_walk/W-25.png',
        './img/2_character_pepe/2_walk/W-26.png'
    ];

    IMGAES_JUMPING = [
        `./img/2_character_pepe/3_jump/J-31.png`,
        `./img/2_character_pepe/3_jump/J-32.png`,
        `./img/2_character_pepe/3_jump/J-33.png`,
        `./img/2_character_pepe/3_jump/J-34.png`,
        `./img/2_character_pepe/3_jump/J-35.png`,
        `./img/2_character_pepe/3_jump/J-36.png`,
        `./img/2_character_pepe/3_jump/J-37.png`,
        `./img/2_character_pepe/3_jump/J-38.png`,
        `./img/2_character_pepe/3_jump/J-39.png`,
    ];

    IMGAES_DEAD = [
        `./img/2_character_pepe/5_dead/D-51.png`,
        `./img/2_character_pepe/5_dead/D-52.png`,
        `./img/2_character_pepe/5_dead/D-53.png`,
        `./img/2_character_pepe/5_dead/D-54.png`,
        `./img/2_character_pepe/5_dead/D-55.png`,
        `./img/2_character_pepe/5_dead/D-56.png`,
        `./img/2_character_pepe/5_dead/D-57.png`
    ];

    IMGAES_HURT = [
        `./img/2_character_pepe/4_hurt/H-41.png`,
        `./img/2_character_pepe/4_hurt/H-42.png`,
        `./img/2_character_pepe/4_hurt/H-43.png`
    ];

    world;
    speed = 10;

    constructor() {
        super().loadImage('./img/2_character_pepe/1_idle/idle/I-1.png');
        this.loadImages(this.IMGAES_WALKING);
        this.loadImages(this.IMGAES_JUMPING);
        this.loadImages(this.IMGAES_DEAD);
        this.loadImages(this.IMGAES_HURT);
        this.applyGravity();
        this.animate();
    }

    // damit werden die Bilder Ausgetauscht um so eine animation darzustellen
    animate() {

        setInterval(() => {
            if (this.world.keyboard.RIGHT && this.x < this.world.level.level_end_x) {
                this.otherDirection = false;
                this.moveRight();
            }
            // hier wird beim (this.world.keyboard.LEFT && this.x > 0) das wenn this.x kleiner als 0 wird der chara nicht weiter links laufen kann
            if (this.world.keyboard.LEFT && this.x > 0) {
                this.otherDirection = true;
                this.moveLeft();
            }

            if (this.world.keyboard.UP && !this.isAboveGround()) {
                this.jump();

            }

            this.world.camera_x = -this.x + 100;

        }, 1000 / 60)

        setInterval(() => {

            if (this.isDead()) {
                this.playAnimation(this.IMGAES_DEAD);

            } else if (this.isHurt()) {
                this.playAnimation(this.IMGAES_HURT);

            } else if (this.isAboveGround()) {
                // wird für wenn er in der luft ist die JUmping Imgaes animiert
                this.playAnimation(this.IMGAES_JUMPING);
            } else {
                if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {

                    //Walk Animation
                    this.playAnimation(this.IMGAES_WALKING);
                }
            }
        }, 100)

    }

    jump() {
        this.speedY = 30;

    }
}