// ==========================================
// 1. ARRAY OF OBJECTS
// ==========================================
const products = [
  { id: 1, name: "Keyboard", price: 1500 },
  { id: 2, name: "Mouse", price: 800 },
];

// ==========================================
// 2. ARRAY
// ==========================================
let cart = [];

// ==========================================
// 3. ARROW FUNCTION + PARAMETER
// Topics: Arrow Function, Function Parameter,
// Array.find(), Callback Function, if Statement
// ==========================================

const addToCart = (productId) => {
  const product = products.find(
    (product) => product.id === productId
  );
  if (product) {
    // Spread Operator + Array Copy
    // Adds the product to the existing cart.
    cart = [...cart, product];
  }
};
// ==========================================
// 4. ARROW FUNCTION + IMPLICIT RETURN
// Topics: Arrow Function, Array.reduce(),
// Callback Function, Accumulator, Object Properties
// ==========================================
const getCartTotal = () =>
  // reduce() calculates the total price.
  cart.reduce(
    (total, product) => total + product.price,
    0
  );

// ==========================================
// 5. FUNCTION CALL
// ==========================================
addToCart(1);
addToCart(2);
// ==========================================
// 6. OUTPUT
// ==========================================
console.log(cart);
console.log("Total:", getCartTotal());