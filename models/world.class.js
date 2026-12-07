class World {
    character = new Character();
    enemies = [
        new chicken(),
        new chicken(),
        new chicken(),
    ];
    clouds = [
        new Cloud()
    ];
    backgroundObject = [
        //als erstes im bild
        new BackgroundObject('./img/5_background/layers/air.png', 0),
        //zweites im bild
        new BackgroundObject('./img/5_background/layers/3_third_layer/1.png', 0),
        //drittes im bild
        new BackgroundObject('./img/5_background/layers/2_second_layer/1.png', 0),
        //viertes im bild
        new BackgroundObject('./img/5_background/layers/1_first_layer/1.png', 0),

        //Fängt wieder alles von neu an
        new BackgroundObject('./img/5_background/layers/air.png', 719),

        new BackgroundObject('./img/5_background/layers/3_third_layer/2.png', 719),

        new BackgroundObject('./img/5_background/layers/2_second_layer/2.png', 719),

        new BackgroundObject('./img/5_background/layers/1_first_layer/2.png', 719),


    ];
    canvas;
    ctx;
    keyboard;
    camera_x = 0;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();

    }

    setWorld() {
        this.character.world = this;
    }

    draw() {
        //dies Clear es bei canvas alles
        //dadurch das Canvas nur in constructor als parameter ist kann es nicht von außen greifen des wegen in constructor this.canvas = canvas;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        //für denn Background
        this.addObjectToMap(this.backgroundObject);

        //Das hier ist für die Wolken
        this.addObjectToMap(this.clouds);

        // das zeichnet denn jeweiligen element. jetzt hier Character pepe
        this.addToMap(this.character);

        //hier gehen wir in dem enemy array mit foreach durch und soll alle in dem array zeichnen.
        this.addObjectToMap(this.enemies);

        this.ctx.translate(-this.camera_x, 0);


        //draw() wird immer wieder aufgerufen,
        //aufpassen wird je nach Grafikkarte beeinflusst. schwächer = weniger bild pro secunde. 
        // die function is asyncron bissle später ausgeführt.
        //bei let self wird this eingebspeichert weil er in der function nicht mehr zugreifen kann zu this.
        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }

    addObjectToMap(objs) {
        objs.forEach(o => {
            this.addToMap(o);
        });
    }

    //Das hier wird als allgeimne funktion das man nicht immer einzeln this.ctx.drawImage schreiben und das in einer drawImage() ist.
    addToMap(mo) {

        if (mo.otherDirection) {
            this.flipImage(mo)
        }

        this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);

        if (mo.otherDirection) {
            this.flipImageBack(mo)
        }
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }


}