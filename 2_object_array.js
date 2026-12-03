// Object***************
console.log("*****Object*****");
const user = {
  name: "Irfan",
  age: 26,
  skills: ["php", "laravel", "js", "Anguler"],
};
console.log(user.name);
console.log(user["age"]);
console.log(user.skills[2]);

// Array***************
console.log("*****Array*****");

const array_skills = ["html", "java", "css", "bootstrap"];

console.log(array_skills[1]);

array_skills.push("php", "laravel");
console.log(array_skills);

array_skills.pop();
console.log(array_skills);
