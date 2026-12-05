/*Exception handling in TypeScript is a mechanism used to handle runtime errors 
  so that a program can execute smoothly instead of terminating unexpectedly.

TypeScript provides four important keywords for exception handling:

| Keyword |    Purpose                                          |
| ------- | --------------------------------------------------- |
| try     | Contains code that might produce an error.          |
| throw   | Manually generates an exception.                    |
| catch   | Executes when an exception occurs in the try block. |
| finally | Executes whether an exception occurs or not.        |

2)8(4
   _
   8
   _
   0

Divisor: The number by which we divide. ---> 2
Dividend: The number being divided. ---> 8
Quotient: The answer obtained after division. ---> 4
Remainder: The value left over after division. ---> 0
*/

const dividend:number = 250;
const divisor:number = 5;

try {

    if(divisor === 0){
        throw new Error("Division by zero is not allowed");
    }

    const remainder:number = (dividend/divisor);
    console.log("Result: ", remainder);

} catch(error) {

    console.log("Exception occured: ", error);

} finally {

    console.log("Executing completed");
}
