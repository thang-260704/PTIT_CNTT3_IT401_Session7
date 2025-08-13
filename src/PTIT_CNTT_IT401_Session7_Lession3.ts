abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void;

    public printName(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    public makeNoise(): void {
        console.log("gâu gâu");
    }
}

const myCat = new Cat("Tom");
myCat.printName();
myCat.makeNoise();

const myDog = new Dog("Spike");
myDog.printName();
myDog.makeNoise();