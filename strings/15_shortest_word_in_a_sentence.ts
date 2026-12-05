
const input: string = "Senior Test Automation Lead";
const words: string[] = input.split(/\s+/);

let shortest_word: string = words[0]!;

for (const word of words) {
    if (word.length < shortest_word.length) {
        shortest_word = word;
    }
}

console.log("Shortest word:", shortest_word);
