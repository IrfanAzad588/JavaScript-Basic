// async/await*****************
console.log("*****async/await*****");

function orderFood_2() {
  // This function returns a promise that is fulfilled after the timer finishes.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Your food is ready, take it!");
    }, 3000);
  });
}

async function getFood() {
  console.log("Ordering food...");
  // `await` pauses only this async function until the promise is fulfilled.
  const food = await orderFood_2();
  console.log(food);
  console.log("Eat your food!");
}
getFood();
