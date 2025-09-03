class Animal {
    constructor() {
        if (new.target === Animal) {
            throw new Error("Animal adalah abstract class, tidak bisa diinstansiasi!");
        }
    }

    makeSound() {
        throw new Error("Harus di implementasikan di subclass!");
    }
}

class Dog extends Animal {
    makeSound() {
        return "Woof!";
    }
}

class Cat extends Animal {
    makeSound() {
        return "Meow!";
    }
}

let d = new Dog();
console.log(d.makeSound());

// let a = new Animal(); //error
