//Write a program to count the number of words in a sentence.

const sentence: string = "TEST AUTOMATION LEAD";
let words: string[] = sentence.split(/\s+/);
//let count_of_words: number = words.length;

let count_of_words: number = 0;

for(let i = 0; i < words.length; i++){
    count_of_words++
}

console.log("Count of words: ", count_of_words);