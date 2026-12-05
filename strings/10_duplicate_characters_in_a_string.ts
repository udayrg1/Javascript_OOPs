const input: string = "character";

let seen: string = "";
let duplicates: string = "";

for( let char of input){
    if(seen.includes(char)){


        if(!duplicates.includes(char)){
            duplicates+=char;
        }
    } else {
        seen+=char;
    }
}

console.log("Duplicate characters:", duplicates)