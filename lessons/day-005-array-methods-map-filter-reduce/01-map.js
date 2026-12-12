// Day 5, part 1: Array.prototype.map
// Run with:  node 01-map.js
//
// map() calls your function once per item and builds a NEW array
// from whatever you return. Same length in, same length out.
// The original array is never changed.

// ---------------------------------------------------------------
// The basics
// ---------------------------------------------------------------
const prices = [10, 25, 40];
const withTax = prices.map((price) => price * 1.2);
console.log('With tax:', withTax); // [12, 30, 48]
console.log('Original untouched:', prices); // [10, 25, 40]

// The same thing with a for loop, for comparison.
// map() replaces this "make empty array, loop, push" boilerplate.
const withTaxLoop = [];
for (const price of prices) {
  withTaxLoop.push(price * 1.2);
}
console.log('Loop version:', withTaxLoop);

// ---------------------------------------------------------------
// The callback gets (item, index, array)
// ---------------------------------------------------------------
const names = ['Ada', 'Grace', 'Linus'];
const numbered = names.map((name, index) => `${index + 1}. ${name}`);
console.log(numbered); // ['1. Ada', '2. Grace', '3. Linus']

// ---------------------------------------------------------------
// Mapping objects: pick fields, or build new objects
// ---------------------------------------------------------------
const tasks = [
  { id: 't1', title: 'Install Expo', done: true },
  { id: 't2', title: 'Learn map()', done: false },
  { id: 't3', title: 'Build an app', done: false },
];

// Pick one field (destructuring from Day 4 in the parameter)
const titles = tasks.map(({ title }) => title);
console.log('Titles:', titles);

// Build new objects. Note the parentheses around the object literal:
// without them, { } would be read as a function body (Day 3 rule).
const labels = tasks.map((task) => ({
  id: task.id,
  label: `${task.done ? '✅' : '⬜'} ${task.title}`,
}));
console.log('Labels:', labels);

// ---------------------------------------------------------------
// Immutable "update one item" — the React state pattern
// ---------------------------------------------------------------
// Toggle t2 without mutating anything: copy the one that matches
// (spread from Day 4), return every other item unchanged.
const toggled = tasks.map((task) =>
  task.id === 't2' ? { ...task, done: !task.done } : task
);
console.log('t2 after toggle:', toggled[1].done); // true
console.log('t2 in original:', tasks[1].done); // false (untouched)
console.log('Unchanged items are reused:', toggled[0] === tasks[0]); // true

// ---------------------------------------------------------------
// Common mistake: forgetting to return
// ---------------------------------------------------------------
// With curly braces you MUST write `return`, otherwise you get undefined.
const oops = prices.map((price) => {
  price * 2; // no return!
});
console.log('Forgot return:', oops); // [undefined, undefined, undefined]

const fixed = prices.map((price) => {
  return price * 2;
});
console.log('Fixed:', fixed); // [20, 50, 80]

// ---------------------------------------------------------------
// Preview: this is exactly how React Native renders lists
// ---------------------------------------------------------------
// In JSX you'll write:
//   {tasks.map((task) => <Text key={task.id}>{task.title}</Text>)}
// map turns an array of DATA into an array of ELEMENTS.
const fakeJsx = tasks.map((task) => `<Text key="${task.id}">${task.title}</Text>`);
console.log(fakeJsx.join('\n'));
