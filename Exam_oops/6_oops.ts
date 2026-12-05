//Create a Square class -->  Calculate area (side*side) and perimeter (4 * side).

class Square {
    sides: number;

    constructor(side: number) {
        this.sides = side;
    }

    calculateArea(): number {
        return this.sides * this.sides;
    }

    calculatePerimeter(): number {
        return 4 * this.sides;
    }
}

let s1 = new Square(5);

console.log("Area of the square: " + s1.calculateArea());
console.log("Perimeter of the square: " + s1.calculatePerimeter());