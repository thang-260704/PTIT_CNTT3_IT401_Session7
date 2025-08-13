"use strict";
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount = 1) {
        this.speed = Math.max(0, this.speed - amount);
    }
    speedUp(amount = 1) {
        this.speed += amount;
    }
    showSpeed() {
        console.log(`Current speed: ${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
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
