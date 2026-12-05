//Write a program to count frequency of each character in a string.

const input: string = "recommendation";
const freq:{[key: string]: number} = {};

for(const char of input){
    freq[char] = (freq[char] || 0) + 1;
}

for(const char in freq){
    console.log(char +":"+ freq[char]);
}