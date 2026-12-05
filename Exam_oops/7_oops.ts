//Demonstrate Encapsulation using Private Fields -->  Hide balance from outside from a bank account details

class BankAcc{

    #bankBalance: number;

    constructor(accountbalance: number){
        this.#bankBalance = accountbalance;
    }

    setBalance(accountbalance: number){
        this.#bankBalance = accountbalance;
    }

    getBalance(): number{
        return this.#bankBalance;
    }
}

let ATMUser = new BankAcc(676554);

console.log(ATMUser.getBalance())