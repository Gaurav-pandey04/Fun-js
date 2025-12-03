// Abstraction + Base Class
class Animal{
    constructor(name) {
        if (new.target === Animal){
            throw new Error("Animal is an abstract class and cannot be instantiated.");
        }
        this._name = name;
    }

    speak(){
        throw new Error("Method 'speak()' must be implemented.");
    }

    get name(){
        return this._name;
    }
}

// Inheritance + Polymorphism
class Dog extends Animal{
    constructor(name, breed){
        super(name);
        this._breed = breed
    }

    speak(){
        return `${this.name} barks!`;
    }
}

class Cat extends Animal{
    constructor(name, color){
        super(name);
        this._color = color;
    }

    speak(){
        return `${this.name} meows!`;
    }
}

// Encapsulation via Getter
class Pets{
    constructor(){
        this._animals = [];
    }

    addAnimal(animal){
        this._animals.push(animal);
    }

    list(){
        this._animals.forEach(animal => {
            console.log(animal.speak());
        });
    }
}

const myPets = new Pets();

myPets.addAnimal(new Dog("Max", "German Shepherd"));
myPets.addAnimal(new Cat("Luna", "White"));

myPets.list();