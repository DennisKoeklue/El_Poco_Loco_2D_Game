class World {
    character = new Character();
    level = level1;
    canvas;
    ctx;
    keyboard;
    camera_x = 0;
    statusBar = [
        new StatusBar('health', 20, 20),
        new StatusBar('coins', 20, 60),
        new StatusBar('bottles', 20, 105)
    ];
    throwableObjects = [];
    collectedCoins = 0;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;

        this.draw();
        this.setWorld();
        this.run();

    }


    setWorld() {
        this.character.world = this;
    }

    //Checkt ob eine Collision mit dem Charackter gibt. 
    run() {
        setInterval(() => {
            //check Collision
            this.checkCollisions();
            this.checkthrowObjects();
        }, 200);
    }

    checkthrowObjects() {
        if (this.keyboard.D) {
            let bottle = new ThrowableObject(this.character.x + 100, this.character.y + 100);
            this.throwableObjects.push(bottle);
        }
    }

    checkCollisions() {
        //check Collision
        this.level.enemies.forEach((enemy) => {
            if (this.character.isColliding(enemy)) {
                this.character.hit();
                this.statusBar[0].setPersectage(this.character.energy);

            }
        })

        // Collision mit Coins
        this.level.coins.forEach((coin, index) => {
            if (this.character.isColliding(coin)) {

                this.level.coins.splice(index, 1);

                this.collectedCoins = Math.min(this.collectedCoins + 20, 100);

                this.statusBar[1].setPersectage(this.collectedCoins);
            }
        });
    }

    draw() {
        //dies Clear es bei canvas alles
        //dadurch das Canvas nur in constructor als parameter ist kann es nicht von außen greifen des wegen in constructor this.canvas = canvas;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        //für denn Background
        this.addObjectToMap(this.level.backgroundObject);

        //Das hier ist für die Wolken
        this.addObjectToMap(this.level.clouds);

        this.ctx.translate(-this.camera_x, 0);
        // ---------- space for fixed Objects-------

        // das zeichnet ein StatusBar
        this.addObjectToMap(this.statusBar);
        this.ctx.translate(this.camera_x, 0);

        // das zeichnet denn jeweiligen element. jetzt hier Character pepe
        this.addToMap(this.character);
        this.addObjectToMap(this.throwableObjects);

        //hier gehen wir in dem enemy array mit foreach durch und soll alle in dem array zeichnen.
        this.addObjectToMap(this.level.enemies);
        this.addObjectToMap(this.level.coins);
        this.addObjectToMap(this.level.bottles);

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

        mo.draw(this.ctx);
        mo.drawFrame(this.ctx);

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