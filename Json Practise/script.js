// Step 1: Create a JSON string

const personJSON = '{"name":"Hamza Ali","age":24}';

// Step 2: Convert JSON string into JavaScript object

const person = JSON.parse(personJSON);

// Step 3: Print data in Console

console.log("Person Name:", person.name);

console.log("Person Age:", person.age);