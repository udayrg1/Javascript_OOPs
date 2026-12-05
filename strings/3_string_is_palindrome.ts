const input: string = "MADAM";
let reversed_input: string = "";

for(let i = input.length -1; i >= 0; i--){
    reversed_input+=input[i];
}

if(reversed_input === input){
    console.log("Given string is a Palindrome");
} else {
    console.log("Given string is not a Palindrome");
}