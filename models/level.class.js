class Level {
    enemies;
    clouds;
    backgroundObject;
    
    // das wird für die grenze das der Character nicht raus läuft
    level_end_x = 2250;

    constructor(enemies, clouds, backgroundObject){
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObject = backgroundObject
    }
}