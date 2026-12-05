//method overloading: In a class, we can have many method with same method name

class Forest{

    lion():void{
        console.log("lion method without parameters")
    }

    lion(color:string):void{
        console.log("lion method with one parameter")
    }

    lion(gender:string):void{
        console.log("lion method with gender parameter")
    }
}

let animal = new Forest();
animal.lion();

//In TS, even without parameters we can call a method in this case any method can execute within the class 
// so method overloading is not possible