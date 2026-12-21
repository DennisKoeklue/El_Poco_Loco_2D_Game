class DrawableObjects {

    img;
    imageChache = {};
    currentImage = 0;
    x = 120;
    y = 280;
    height = 150;
    width = 100;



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
        // instanceof prüft, ob `this` (das aktuelle Objekt) von einer der
        // aufgezählten Klassen abgeleitet ist.
        // Nur Character, chicken und Endboss bekommen den blauen Rahmen.
        // Neue Klassen hier ergänzen, sonst werden sie nicht gezeichnet!
        if (this instanceof Character || this instanceof chicken || this instanceof Endboss || this instanceof Coins || this instanceof Bottles || this instanceof ThrowableObject) {
            ctx.beginPath();
            ctx.lineWidth = '5';
            ctx.strokeStyle = 'blue';
            ctx.rect(this.x, this.y, this.width, this.height);
            ctx.stroke();
        }
    }
}
