// for loop***************
console.log("*****for loop*****");
for (let i = 1; i <= 5; i++) {
  console.log("value", i);
}

// forEach***************
console.log("*****forEach*****");
const colors = ["Red", "Blue", "Black", "White", "Green"];

colors.forEach((color, index) => {
  console.log(index, color);
});