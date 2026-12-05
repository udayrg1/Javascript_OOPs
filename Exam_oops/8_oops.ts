/* Create a Student class with:

* name 

* age 

* displayDetails() */

class Student{

    stdName: string;
    stdAge: number;

    constructor(name: string, age: number){
        this.stdName = name;
        this.stdAge = age;
    }

    displayDetails(): void{
        console.log("Student name is: " +this.stdName);
        console.log("Student age is: " +this.stdAge);
    }
}

let info = new Student("Uday", 29);
info.displayDetails();