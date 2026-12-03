// lexical scope***************
console.log("*****lexical scope*****");

const globalVariable = "Global";

function testScope() {
  // Inner code can access variables from its outer (global) scope.
  const localVariable = "Local";
  console.log(globalVariable);
  console.log(localVariable);
}

testScope();

// Closures***************
console.log("*****Closures*****");

function container() {
  // This variable is private to each call of `container`.
  let count_closures = 0;
  return function () {
    // The returned function closes over and keeps access to `count_closures`.
    count_closures++;
    return count_closures;
  };
}

const increment_1 = container();
// Calling the same returned function shares its remembered `count_closures` value.
console.log(increment_1());
console.log(increment_1());
console.log(increment_1());

const increment_2 = container();
// A new call to `container` creates a separate closure with its own count.
console.log(increment_2());
console.log(increment_2());
console.log(increment_2());





// Here is what happens:
// 1.     () executes.
// 2. count starts at 0.
// 3. counter() returns an inner function.
// 4. That inner function is stored in increment.
// 5. The inner function remembers the count variable.
// Important: counter() has finished, but the inner function still remembers count.
