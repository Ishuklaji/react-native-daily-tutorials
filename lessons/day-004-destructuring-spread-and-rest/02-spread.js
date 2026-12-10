// Day 4, part 2: the spread operator (...)
// Run with:  node 02-spread.js
//
// Spread "unpacks" an array or object into a new one.
// It is the #1 tool for updating React state without mutating it.

// ---------------------------------------------------------------
// Spreading arrays
// ---------------------------------------------------------------
const fruits = ['apple', 'banana'];
const moreFruits = [...fruits, 'cherry']; // copy + add at the end
const withMango = ['mango', ...fruits]; // copy + add at the start
console.log(moreFruits, withMango);
console.log('Original untouched:', fruits); // ['apple', 'banana']

// Combine arrays
const veggies = ['carrot', 'pea'];
const groceries = [...fruits, ...veggies];
console.log('Groceries:', groceries);

// Copy an array (a NEW array, so === is false)
const copy = [...fruits];
console.log('Copy equal content?', copy.join() === fruits.join()); // true
console.log('Same array?', copy === fruits); // false

// Spread into function arguments
const scores = [12, 99, 47];
console.log('Max score:', Math.max(...scores)); // 99

// Strings are iterable too
console.log('Letters:', [...'hey']); // ['h', 'e', 'y']

// ---------------------------------------------------------------
// Spreading objects
// ---------------------------------------------------------------
const baseUser = { name: 'Ada', level: 1, theme: 'light' };

// Copy and override: LATER properties win
const leveledUp = { ...baseUser, level: 2 };
console.log('Leveled up:', leveledUp);
console.log('Original untouched:', baseUser);

// Order matters! Here the spread comes last, so it overwrites level
const oops = { level: 2, ...baseUser };
console.log('Oops, level is back to', oops.level); // 1

// Merge defaults with user choices
const defaults = { theme: 'light', fontSize: 16, notifications: true };
const userPrefs = { theme: 'dark' };
const finalSettings = { ...defaults, ...userPrefs };
console.log('Final settings:', finalSettings);

// ---------------------------------------------------------------
// Immutable updates: the React way to change state
// ---------------------------------------------------------------
const tasks = [
  { id: 1, title: 'Learn spread', done: false },
  { id: 2, title: 'Learn rest', done: false },
];

// Add a task (new array)
const added = [...tasks, { id: 3, title: 'Practice', done: false }];

// Toggle task 1 (new array AND a new object for the changed task)
const toggled = tasks.map((t) => (t.id === 1 ? { ...t, done: !t.done } : t));

// Remove task 2 (filter also returns a new array; more on Day 5)
const removed = tasks.filter((t) => t.id !== 2);

console.log('Added:', added.length, 'tasks');
console.log('Toggled:', toggled[0]);
console.log('Removed:', removed);
console.log('Original task 1 still not done:', tasks[0].done); // false

// ---------------------------------------------------------------
// Gotcha: spread is a SHALLOW copy
// ---------------------------------------------------------------
const profile = { name: 'Grace', address: { city: 'NYC' } };
const shallow = { ...profile };
shallow.address.city = 'Boston'; // changes the SAME nested object!
console.log('Original city changed too:', profile.address.city); // Boston

// Fix: spread every level you change
const profile2 = { name: 'Grace', address: { city: 'NYC' } };
const deepEnough = { ...profile2, address: { ...profile2.address, city: 'Boston' } };
console.log('Original city safe:', profile2.address.city, '| new:', deepEnough.address.city);
