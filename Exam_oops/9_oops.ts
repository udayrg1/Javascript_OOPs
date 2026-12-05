//Write a program to create a class with constructor and display object data.

class Dessert{

    iceCreamName: string;
    iceCreamQuantity: string;
    iceCreamPrice: number;

    constructor(name:string, qty: string, price: number){
        this.iceCreamName = name;
        this.iceCreamQuantity = qty;
        this.iceCreamPrice = price;
    }

    displayDessertInfo(): void{
        console.log("IceCream Name is: " + this.iceCreamName);
        console.log("IceCream Quantity is: " + this.iceCreamQuantity);
        console.log("IceCream Price is: " + this.iceCreamPrice);
    }
}

let iceCream = new Dessert("ButterScotch", "500ml", 480);
iceCream.displayDessertInfo();