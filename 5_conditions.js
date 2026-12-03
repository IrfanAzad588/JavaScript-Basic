// Conditions***************
console.log("*****Conditions*****");
// If-Else***************
const getAge = 15;
if (getAge > 18) {
  console.log("Adult!");
} else if (getAge < 5) {
  console.log("Child!");
} else {
  console.log("Minor!");
}

// Switch***************
const day = 3;

switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  default:
    console.log("Invalid day");
}
