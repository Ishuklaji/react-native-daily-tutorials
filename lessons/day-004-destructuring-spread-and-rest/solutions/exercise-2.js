// Day 4 · Exercise 2 solution: immutable updates with spread.
// Run with: node solutions/exercise-2.js

const cart = [
  { id: 1, qty: 1 },
  { id: 2, qty: 3 },
];

// Change ONE item: copy the array with map, copy the matching object with spread.
const cart2 = cart.map((item) => (item.id === 2 ? { ...item, qty: 4 } : item));

// Add at the START: new item first, then spread the old items.
const cart3 = [{ id: 3, qty: 1 }, ...cart];

console.log('cart2:', cart2); // [ { id: 1, qty: 1 }, { id: 2, qty: 4 } ]
console.log('cart3:', cart3); // [ { id: 3, qty: 1 }, { id: 1, qty: 1 }, { id: 2, qty: 3 } ]
console.log('cart (unchanged):', cart); // [ { id: 1, qty: 1 }, { id: 2, qty: 3 } ]

// Common mistake: cart[1].qty = 4 would change `cart` too, because
// cart2 = cart only copies the reference, not the array.
