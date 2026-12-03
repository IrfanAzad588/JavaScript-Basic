// Promise***************
console.log("*****Promise*****");

const foodOrder = new Promise((resolve, reject) => {
  // A promise represents a result that may be available now or later.
  const foodReady = true;
  if (foodReady) {
    resolve("Your food is ready!");
  } else {
    reject("Sorry! food is not available");
  }
});

foodOrder
  // `then` handles a fulfilled promise; `catch` handles a rejected one.
  .then((message) => console.log(message))
  .catch((error) => console.log(error));

// try/catch***************
console.log("*****try/catch*****");

function withdrawMoney(pin) {
  try {
    // Code that may throw an error belongs in `try`.
    console.log("Checking your password...");
    if (pin != 1234) {
      throw new Error("Incorrect Password");
    }
    console.log("Correct Password");
  } catch (error) {
    // `catch` prevents the error from stopping the rest of the script.
    console.log(error.message);
  }
}

withdrawMoney(5555);
