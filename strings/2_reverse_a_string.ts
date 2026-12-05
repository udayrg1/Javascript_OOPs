//Write a program to reverse a string.

const word: string = "testing";
let reversed_word:string = "";

for(let i = word.length - 1; i >= 0; i--){
    reversed_word+=word[i];
}

console.log("Reversed String: ", reversed_word);