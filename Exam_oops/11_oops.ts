//Create an interface calculate with methods Add, Subtract, Multiply and Divide and implement them in MyCalculator class

interface Calculator{
    add(): void;
    subtract(): void;
    multiply(): void;
    divide(): void;
}

class MyCalculator implements Calculator{
    add():void{
        console.log("Add: " + (3 + 5))
    }
    subtract():void{
        console.log("subtract: " + (5 - 3))
    }
    multiply():void{
        console.log("multiply: " + (5 * 3))
    }
    divide():void{
        console.log("multiply: " + (15 / 3))
    }
}

let result = new MyCalculator();
result.add();
result.subtract()
result.multiply()
result.divide()
