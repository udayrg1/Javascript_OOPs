//12_Write a program to check whether two strings are anagrams.
function checkAnagram(string1:string, string2:string): boolean{

    if(string1.length !== string2.length){
        return false;
    }

    const freq:{[key: string]: number} = {}; //R: 1, A: 1, C: 1, E: 1

    for(const char of string1){
        freq[char] = (freq[char] || 0) + 1;
    }

    for(const char of string2){
        if(!freq[char]){
            return false;
        }
        freq[char]--; //R: 1, A: 1, C: 1, E: 1 (-C: 1, -A: 1, -R: 1, -E: 1)  --> R: 0, A: 0, C: 0, E: 0
    }
    return true
}

const string1: string = "RACE";
const string2: string = "CARE";

if(checkAnagram(string1, string2)){
    console.log("Strings are Anagrams")
} else {
    console.log("Strings are not Anagrams")
}