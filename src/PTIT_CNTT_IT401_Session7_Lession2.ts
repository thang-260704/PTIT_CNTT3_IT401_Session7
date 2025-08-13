class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: string;

    constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    public slowDown(amount: number = 1): void {
        this.speed = Math.max(0, this.speed - amount);
}

public speedUp(amount: number = 1): void {
        this.speed += amount;
    }
    public showSpeed(): void {
        console.log(`Current speed: ${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    private gear: number;

    constructor(name: string, speed: number, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }

   public showInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`ID: ${this.id}`);
    console.log(`Speed: ${this.speed}`);
        console.log(`Gear: ${this.gear}`);
    }
}
const myBike = new Bicycle("Mountain Bike", 15, "B123", 5);
myBike.showInfo();
myBike.speedUp(5);
myBike.showSpeed();
myBike.slowDown(3);
myBike.showSpeed();
myBike.showInfo();