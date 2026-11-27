class World {
    character = new Character();
    enemies = [
        new chicken(),
        new chicken(),
        new chicken(),
    ];
    canvas;
    ctx;

    constructor(canvas) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.draw();

    }

    draw() {
        //dies Clear es bei canvas alles
        //dadurch das Canvas nur in constructor als parameter ist kann es nicht von außen greifen des wegen in constructor this.canvas = canvas;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        // das zeichnet denn jeweiligen element. jetzt hier Character pepe
        this.ctx.drawImage(this.character.img, this.character.x, this.character.y, this.character.width, this.character.height);

        //hier gehen wir in dem enemy array mit foreach durch und soll alle in dem array zeichnen.
        this.enemies.forEach(enemy => {
            this.ctx.drawImage(enemy.img, enemy.x, enemy.y, enemy.width, enemy.height);
        });


        //draw() wird immer wieder aufgerufen,
        //aufpassen wird je nach Grafikkarte beeinflusst. schwächer = weniger bild pro secunde. 
        // die function is asyncron bissle später ausgeführt.
        //bei let self wird this eingebspeichert weil er in der function nicht mehr zugreifen kann zu this.
        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }


}