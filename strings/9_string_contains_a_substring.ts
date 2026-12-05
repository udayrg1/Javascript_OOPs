//Write a program to check whether a string contains a substring.

const full_string: string = "Quality Lead";
const substring: string = "Lead";

if(full_string.includes(substring)){
    console.log("Substring found");
} else {
    console.log("Substring not found");
}