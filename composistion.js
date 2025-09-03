class Engine {
    start() {
        console.log("Mesin nyala");
    }
}

class GPS {
    navigasi() {
        console.log("Navigasi.....");
    }
}

class Car {
    constructor() {
        this.engine = new Engine();
        this.gps = new GPS();
    }
    drive() {
        this.engine.start();
        this.gps.navigasi();
        console.log("Mobil jalan");
    }
}

let car = new Car();
car.drive();