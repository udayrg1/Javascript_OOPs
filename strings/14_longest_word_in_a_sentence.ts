//Write a program to find the longest word in a sentence.
const input: string = "Senior Test Automation Lead";
const words: string[] = input.split(/\s+/);

let length: number = 0;

for(let word of words){
    if(word.length > length){
        length = word.length
    }
}

console.log(length);