// Day 5, part 3: Array.prototype.reduce
// Run with:  node 03-reduce.js
//
// reduce() boils an array down to ONE value: a number, a string,
// an object, even another array. You give it:
//   1. a callback (accumulator, item) => newAccumulator
//   2. a starting value for the accumulator
// Whatever the callback returns becomes the accumulator for the next item.

// ---------------------------------------------------------------
// The classic: summing numbers
// ---------------------------------------------------------------
const scores = [12, 30, 8];
const total = scores.reduce((sum, score) => sum + score, 0);
console.log('Total:', total); // 50

// Step by step, this is what happened:
//   start: sum = 0
//   item 12 -> return 0 + 12  = 12
//   item 30 -> return 12 + 30 = 42
//   item 8  -> return 42 + 8  = 50   <- final result
scores.reduce((sum, score) => {
  console.log(`  sum=${sum}, score=${score} -> ${sum + score}`);
  return sum + score;
}, 0);

// ---------------------------------------------------------------
// Totals from objects (a shopping cart)
// ---------------------------------------------------------------
const cart = [
  { name: 'Coffee', price: 3.5, qty: 2 },
  { name: 'Bagel', price: 2.25, qty: 1 },
  { name: 'Juice', price: 4, qty: 3 },
];
const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log('Cart total: $' + cartTotal.toFixed(2)); // $21.25

const itemCount = cart.reduce((count, { qty }) => count + qty, 0);
console.log('Items in cart:', itemCount); // 6

// ---------------------------------------------------------------
// Finding a max/min
// ---------------------------------------------------------------
const priciest = cart.reduce((best, item) => (item.price > best.price ? item : best));
// No starting value here: reduce uses the first item as the start.
// Only safe when the array is NOT empty!
console.log('Most expensive:', priciest.name); // Juice

// ---------------------------------------------------------------
// Building an object: counting and grouping
// ---------------------------------------------------------------
const tasks = [
  { title: 'Install Expo', priority: 'high' },
  { title: 'Learn map()', priority: 'low' },
  { title: 'Learn filter()', priority: 'high' },
  { title: 'Learn reduce()', priority: 'medium' },
];

// Count how many tasks per priority: { high: 2, low: 1, medium: 1 }
const countByPriority = tasks.reduce((counts, task) => {
  // Spread (Day 4) keeps it immutable: new object each step.
  return { ...counts, [task.priority]: (counts[task.priority] ?? 0) + 1 };
}, {});
console.log('Counts:', countByPriority);

// Group titles by priority: { high: [...], low: [...], medium: [...] }
const grouped = tasks.reduce((groups, task) => {
  const existing = groups[task.priority] ?? [];
  return { ...groups, [task.priority]: [...existing, task.title] };
}, {});
console.log('Grouped:', grouped);

// Turn an array into a lookup table keyed by id (very common with API data)
const users = [
  { id: 'u1', name: 'Ada' },
  { id: 'u2', name: 'Grace' },
];
const usersById = users.reduce((byId, user) => ({ ...byId, [user.id]: user }), {});
console.log('Grace via lookup:', usersById.u2.name);

// ---------------------------------------------------------------
// Common mistake: forgetting the starting value
// ---------------------------------------------------------------
try {
  [].reduce((sum, n) => sum + n); // empty array + no start value
} catch (err) {
  console.log('Error:', err.message); // "Reduce of empty array with no initial value"
}
console.log('Safe version:', [].reduce((sum, n) => sum + n, 0)); // 0

// ---------------------------------------------------------------
// When NOT to use reduce
// ---------------------------------------------------------------
// If a simpler method says what you mean, use it. These are clearer:
console.log('Any expensive?', cart.some((i) => i.price > 3.75));
console.log('Names:', cart.map((i) => i.name).join(', '));

// ---------------------------------------------------------------
// All three together
// ---------------------------------------------------------------
// "Total cost of drinks, in cents":
const DRINKS = ['Coffee', 'Juice'];
const drinksCents = cart
  .filter((item) => DRINKS.includes(item.name)) // keep drinks
  .map((item) => Math.round(item.price * 100) * item.qty) // line total in cents
  .reduce((sum, cents) => sum + cents, 0); // add them up
console.log('Drinks total (cents):', drinksCents); // 700 + 1200 = 1900
