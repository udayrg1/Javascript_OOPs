/*
TypeScript supports method overloading through:
1. Multiple overload signatures (declarations)
2. One implementation method (body)


"?"" This means:
- value is an optional parameter.
- You can call the method without passing any argument.
- If you pass an argument, it can be a number or a string.

What happens if we remove ?
Then value becomes mandatory.
So this call will produce an error:

So, ? makes the parameter optional—it allows you to call the method without passing that parameter. 👍
*/

class Forest {

    // Overload signatures
    lion(): void;
    lion(age: number): void;
    lion(gender: string): void;

    // Single implementation
    lion(value?: number | string): void {

        if (typeof value === "number") {
            console.log("lion method with number parameter");
        }
        else if (typeof value === "string") {
            console.log("lion method with gender parameter");
        }
        else {
            console.log("lion method without parameters");
        }
    }
}

let animal = new Forest();

animal.lion();
animal.lion(7);
animal.lion("Male");