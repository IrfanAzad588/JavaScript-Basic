// Event Loop***************
console.log("*****Event Loop*****");
console.log("Example 1:");
console.log("1");
// Timers are queued as macrotasks, even when their delay is 0 milliseconds.
setTimeout(() => console.log("2"), 0);
// Promise callbacks are microtasks, which run before queued timer callbacks.
Promise.resolve().then(() => console.log("3"));
console.log("4");

console.log("Example 2:");
console.log("A");
setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => console.log("C"));
Promise.resolve().then(() => console.log("D"));

console.log("E");
// Expected order: synchronous logs first, then C/D (microtasks), then 2/B (timers).
