const input: string = '{"name": "Uday", "role": "QA Engineer"}';

try{
    const user = JSON.parse(input);

    console.log("Name: ", user.name);
    console.log("Role: ", user.role);

} catch(error) {

    console.log("Unable to parse the JSON");

    if(error instanceof Error){
        console.log("Error:", error.message);
    }

}

console.log("Program executin continues....")