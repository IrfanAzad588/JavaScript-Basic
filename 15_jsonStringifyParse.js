// JSON - stringify & parse***************
console.log("*****JSON - stringify & parse*****");

const user_3 = {
  name: "Irfan",
  email: "irfan@gmail.com",
};

// `stringify` converts a JavaScript object into JSON text for storage or sending.
const jsonData = JSON.stringify(user_3);
console.log(jsonData);

// `parse` converts valid JSON text back into a JavaScript object.
const objectData = JSON.parse(jsonData);
console.log(objectData.name);
