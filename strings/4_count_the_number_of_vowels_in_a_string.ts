const input:string = "ASSURANCE";
const vowels: string = "aeiou";
let vowels_count: number = 0;

for(let char of input.toLowerCase()){
    if(char >= "a" && char <= "z" && vowels.includes(char))
    vowels_count++
}

console.log("Number of vowels: ", vowels_count);