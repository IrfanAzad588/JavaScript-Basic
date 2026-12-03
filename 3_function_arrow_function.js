// Normal Functions***************
console.log("*****Normal Functions*****");
function calculateTotal(price, quantity) {
  // `return` sends the calculated value back to the place where this function was called.
  return price * quantity;
}
// const total = calculateTotal(450, 2);
console.log(calculateTotal(450, 2));

// Arrow Functions***************
console.log("*****Arrow Functions*****");
// This concise arrow function implicitly returns the expression after `=>`.
const add = (a, b) => a + b;
const substract = (c, d) => c - d;

console.log("Sum: " + add(5, 50));
console.log("Sub: " + substract(400, 50));
