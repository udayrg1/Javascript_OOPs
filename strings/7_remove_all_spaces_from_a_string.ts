//Write a program to remove all spaces from a string

const input: string = "   Requirement Tracability Matrix    ";
let words: string[] = input.split(/\s+/); 
let output: string = "";

for(let word of words){
    output+=word;
}

console.log("Spaces removed from a string: ", JSON.stringify(output));