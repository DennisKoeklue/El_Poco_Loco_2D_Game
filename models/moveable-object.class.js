class moveableObject {
    x = 120;
    y = 250;
    img;
    height = 150;
    width = 100;

    //loadImage(`./img/test.png`)
    //Wird zum laden von bilder verwendet
    loadImage(path){
        this.img = new Image(); // ist von Javascript schon ein <img> von HTML
        this.img.src = path;
    }

    // wird später für Objecte z.b für pepe zum bewegen zu bringen und wird denn anderen classen vererbt.
    moveRight() {
        console.log("Moving right");

    }

    // wird später für Objecte z.b für Chicken zum bewegen zu bringen und wird denn anderen classen vererbt.
    moveLeft() {

    }
}