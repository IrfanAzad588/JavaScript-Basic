// map***************
console.log("*****map*****");

const prices = [100, 200, 300, 400];
console.log("main Array: ", prices);
// `map` creates a new array by transforming every item; `prices` stays unchanged.
const doubled = prices.map((price) => price * 2);
console.log("Double Array: ", doubled);

// filter***************
console.log("*****filter*****");
const prices_values = [500, 1000, 50, 200, 300, 10];
// `filter` keeps only items for which the condition is true.
const expensive = prices_values.filter((price) => price >= 500);
console.log("expensive values: ", expensive);

// find***************
console.log("*****find*****");
const all_users = [
  { id: 1, name: "Irfan" },
  { id: 2, name: "Rana" },
  { id: 3, name: "Rahim" },
];

// `filter` returns an array of matches. Use `find` instead when only the first matching user is needed.
const find_user = all_users.filter((user) => user.id == 2);
console.log("Find User: ", find_user);

// reduce***************
console.log("*****reduce*****");
const array_2 = [100, 200, 300];
// `reduce` combines the array into one value. `0` is the starting value of `sum`.
const array_reduce = array_2.reduce((sum, arr) => sum + arr, 0);
console.log("Total Reduce:", array_reduce);
