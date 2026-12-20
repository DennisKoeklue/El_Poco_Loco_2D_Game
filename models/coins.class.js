class Coins extends moveableObject{
    height = 150;
    width = 150;

    IMAGES = [
        './img/8_coin/coin_1.png',
        './img/8_coin/coin_2.png'
    ];

    constructor(x,y){
        super();
        this.x = x;
        this.y = y;

        this.loadImages(this.IMAGES);
        this.loadImage(this.IMAGES[0]);
        this.animate();

    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES);
        }, 100);
    }
}