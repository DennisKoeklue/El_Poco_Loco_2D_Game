class moveableObject {
    x = 120;
    y = 280;
    img;
    height = 150;
    width = 100;
    imageChache = {};
    currentImage = 0;
    speed = 0.15;
    otherDirection = false;
    isAboveAir = false;
    speedY = 0;
    acceleration = 2.5;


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
        return this.y < 180
    }

    //loadImage(`./img/test.png`)
    //Wird zum laden von bilder verwendet
    loadImage(path) {
        this.img = new Image(); // ist von Javascript schon ein <img> von HTML
        this.img.src = path;
    }

    loadImages(arr) {
        arr.forEach(path => {
            let img = new Image();
            img.src = path;
            this.imageChache[path] = img;
        });
    }

    // ist für das Kleiner machen der function von addToMap in world.class
    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }

    // ist für die hitbox/frame für die Collision an denn Objecten.
    drawFrame(ctx) {
        if (this instanceof Character || this instanceof chicken || this instanceof Endboss) {
            ctx.beginPath();
            ctx.lineWidth = '5';
            ctx.strokeStyle = 'blue';
            ctx.rect(this.x, this.y, this.width, this.height);
            ctx.stroke();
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
        let i = this.currentImage % this.IMGAES_WALKING.length; // modulu "%" ist rest, let i = 5 % 6 => 0, rest 5, 6 % 6 => 1, rest 0 
        let path = images[i]
        this.img = this.imageChache[path];
        this.currentImage++;
    }

    jump() {
        return this.speedY = 30;
    }
}