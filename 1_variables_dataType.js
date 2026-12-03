// Variables************
console.log("****Variables****");
const shopName = "Tech store";
// shopName = "Toy store"; // const does not allow reassignment of the variable binding
let totalProduct = 10;
totalProduct = totalProduct + 5;

console.log(shopName);
console.log(totalProduct);

// Data Type*************
console.log("****Data Type****");
const name = "Irfan";
const age = 25;
const job = false;
let type;
const emptyValue = null;

console.log(typeof name);
console.log(typeof age);
console.log(typeof job);
console.log(typeof type);
console.log(typeof emptyValue); //typeof null returns "object". This is a historical JavaScript behavior.
