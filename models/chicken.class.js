class chicken extends moveableObject{
// das überschrieben vom moveableObject 
    y = 350;

    height = 80;
    width = 60;

    constructor(){
        super().loadImage('./img/3_enemies_chicken/chicken_normal/1_walk/1_w.png')

        // ist eine Zufällige zahl wo die chicken sich in der x achse sind
        this.x = 200 + Math.random() * 500;
    }
}