// Spread Operator***************
console.log("*****Spread Operator*****");

const oldSkills = ["HTML", "CSS"];
// Spread (`...`) copies the items from `oldSkills` into a new array.
const newSkills = [...oldSkills, "JavaScript", "Anguler"];

console.log("New Skills: ", newSkills);

// Rest Operator***************
console.log("*****Rest Operator*****");

function convertValueIntoArray(...numbers) {
  // Rest (`...`) collects any number of function arguments into one array.
  return numbers;
}

console.log("Convert Values Into Array", convertValueIntoArray(5, 20, 30, 90));
