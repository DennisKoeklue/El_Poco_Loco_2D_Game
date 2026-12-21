class Bottles extends moveableObject {
    height = 70;
    width = 80;

    IMAGE_BOTTLE = [
        './img/6_salsa_bottle/salsa_bottle.png'
    ];

    IMAGE_SALSA_ONGROUND = [
        './img/6_salsa_bottle/1_salsa_bottle_on_ground.png',
        './img/6_salsa_bottle/2_salsa_bottle_on_ground.png'
    ];

    constructor(x, y) {
        super();
        this.loadImage(this.IMAGE_SALSA_ONGROUND[0]);
        this.x = x;
        this.y = y;
        
    }
}