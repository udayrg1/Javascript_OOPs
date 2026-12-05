/* Create an abstract class for ATM operations like  
abstract void deposit();
abstract void withdraw();
abstract void balance(); 
and do implementation in child class */

abstract class ATM {
    abstract deposit(): void;
    abstract withdraw(): void;
    abstract balance(): void;
}

class ATMOperations extends ATM{
    deposit(): void{
        console.log("User deposited amount is: 500000 Ruppees");
    }
    withdraw(): void{
        console.log("User withdrawn amount is: 100000 Ruppees");
    }
    balance(): void{
        console.log("User balance amount is: 400000 Ruppees");
    }
}

let user = new ATMOperations();
user.deposit();
user.withdraw();
user.balance();