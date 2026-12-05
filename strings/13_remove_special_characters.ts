//Write a program to remove special characters from a string.
const input:string = "!Uday@Kumar#123$45%";
let alphnumberic_char:string = "";

for(let char of input.toLowerCase()){
    if(char >= "a" && char <= "z" || char >= "0" && char <= "9"){
           alphnumberic_char+= char;
    }
}
console.log(alphnumberic_char);