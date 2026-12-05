//Demonstrate Inheritance using Animal and Dog -->  Dog should inherit Animal methods.

class Animal{

    sound():void{
        console.log("Dog barks as Bow Bow");
    }
}

class Dog extends Animal{

    breed():void{
        console.log("Dog breed is Shitzu");
    }
}

let dogInfo = new Dog();
dogInfo.breed();
dogInfo.sound();