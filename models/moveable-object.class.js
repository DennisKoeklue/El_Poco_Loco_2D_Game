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

    // wird später für Objecte z.b für pepe zum bewegen zu bringen und wird denn anderen classen vererbt.
    moveRight() {
        console.log("Moving right");

    }

    // wird später für Objecte z.b für Chicken zum bewegen zu bringen und wird denn anderen classen vererbt.
    moveLeft() {
        // ist ein Intervall wo die wolken sich immer wieder weniger x wird als animation
        setInterval(() => {
            this.x -= this.speed;
        }, 1000 / 60)
    }


    playAnimation(images) {
        let i = this.currentImage % this.IMGAES_WALKING.length; // modulu "%" ist rest, let i = 5 % 6 => 0, rest 5, 6 % 6 => 1, rest 0 
        let path = images[i]
        this.img = this.imageChache[path];
        this.currentImage++;
    }
}