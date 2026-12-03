// Default Parameters***************
console.log("*****Default Parameters*****");

function greet(name = "Guest") {
  console.log(`Hello ${name}`);
}
greet();
greet("Irfan");

// Nullish Coalescing***************
console.log("*****Nullish Coalescing*****");
const userName = null;
const displayName = userName ?? "Guest";
console.log(displayName);
