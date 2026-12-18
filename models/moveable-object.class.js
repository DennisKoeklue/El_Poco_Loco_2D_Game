class moveableObject extends DrawableObjects {

    speed = 0.15;
    otherDirection = false;
    isAboveAir = false;
    speedY = 0;
    acceleration = 2.5;
    energy = 100;
    lastHit = 0;

    /**
     * @type {Object} - Numerical offsets for this instaces coordinates and dimensions,
     * used for collision check.
     */
    offset = {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    };


    // ist für Gravitation für Verschiedene sachen
    applyGravity() {
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }
        }, 1000 / 25);
    }

    // wird einfach gecheckt ob er am boden ist. kann verbessert werden mit neuen bildern zum austausch
    isAboveGround() {
        if (this instanceof ThrowableObject) { // Throwable object should always fall
            return true;
        } else {
            return this.y < 180
        }

    }

    // wird später für Objecte z.b für pepe zum bewegen zu bringen und wird denn anderen classen vererbt.
    moveRight() {
        this.x += this.speed;

    }

    // wird später für Objecte z.b für Chicken zum bewegen zu bringen und wird denn anderen classen vererbt.
    moveLeft() {

        this.x -= this.speed;

    }


    playAnimation(images) {
        let i = this.currentImage % images.length; // modulu "%" ist rest, let i = 5 % 6 => 0, rest 5, 6 % 6 => 1, rest 0 
        let path = images[i]
        this.img = this.imageChache[path];
        this.currentImage++;
    }

    jump() {
        return this.speedY = 30;
    }

    //ist für Collesion
    //character.isColliding(chicken)
    isColliding(mo) {
        return this.x + this.width > mo.x &&
            this.y + this.height > mo.y &&
            this.x < mo.x + mo.width &&
            this.y < mo.y + mo.height;
    }

    // zweiter variante, vllt später relevant
    // isColliding(mo){
    //     return this.x + this.width - this.offset.right > mo.x + mo.offset.left &&
    //     this.y + this.height - this.offset.bottom > mo.y + mo.offset.top &&
    //     this.x + this.offset.left < mo.x + mo.width - mo.offset.right &&
    //     this.y + this.offset.top < mo.y + mo.height - mo.offset.bottom;
    // }


    hit() {
        this.energy -= 5;
        if (this.energy <= 0) {
            this.energy = 0;
        } else {
            this.lastHit = new Date().getTime();
        }
    }

    isHurt() {
        let timePassed = new Date().getTime() - this.lastHit // Defferenz in ms
        timePassed = timePassed / 1000; // Differenz in s

        return timePassed < 0.7;
    }

    isDead() {
        return this.energy == 0;
    }

}