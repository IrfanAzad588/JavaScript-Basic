// Callbacks***************
//Example-1: Basic callback example
console.log("*****Basic callback example*****");

function greet_2(name, callback) {
  console.log("Hi, I am " + name);
  // A callback is a function received as an argument and called later by this function.
  callback();
}
function sayBye() {
  console.log("Goodbye");
}
greet_2("Irfan", sayBye);

//Example-2: Callback using an anonymous function
console.log("*****Callback using an anonymous function*****");
function calculate(a, b, callback) {
  const result = a + b;
  callback(result);
}
calculate(10, 50, function (result) {
  console.log("Result:", result);
});

//Example-3: Callback using an arrow function
console.log("*****Callback using an arrow function*****");

function calculate_arrow(a, b, callback) {
  const result = a + b;

  callback(result);
}

calculate_arrow(10, 20, (result) => {
  console.log("Result:", result);
});

//Example-4: Callback with setTimeout()
console.log("*****Callback with setTimeout()*****");

console.log("Start");

setTimeout(() => {
  console.log("Inside setTimeout");
}, 2000); // The callback runs after at least 2 seconds; JavaScript continues meanwhile.

console.log("End");

//Example-4: Callback with map()
console.log("*****Callback with map()*****");
const numbers = [1, 2, 3, 4, 5];

// `map` uses the supplied callback once for each array item.
const result = numbers.map((num) => {
  return num * 2;
});

console.log(result);

//Example-5: Other examples
console.log("*****Other examples*****");
// filter()
numbers.filter((num) => num > 2);

// reduce()
numbers.reduce((total, num) => total + num, 0);

// forEach()
numbers.forEach((num) => console.log(num));
