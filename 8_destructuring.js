// Destructuring***************
console.log("*****Destructuring*****");

const user_1 = {
  id: 1,
  user_1_name: "Irfan",
  user_1_email: "irfan@gmail.com",
};

// Object destructuring pulls properties into variables with the same names.
const { id, user_1_name, user_1_email } = user_1;
console.log(id, user_1_name, user_1_email);
