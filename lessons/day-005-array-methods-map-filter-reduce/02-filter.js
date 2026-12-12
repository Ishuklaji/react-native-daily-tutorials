// Day 5, part 2: Array.prototype.filter (plus find, some, every)
// Run with:  node 02-filter.js
//
// filter() calls your function once per item and KEEPS the item when
// you return something truthy. It returns a NEW array that is the
// same length or shorter. The original array is never changed.

const tasks = [
  { id: 't1', title: 'Install Expo', done: true, priority: 'high' },
  { id: 't2', title: 'Learn map()', done: true, priority: 'low' },
  { id: 't3', title: 'Learn filter()', done: false, priority: 'high' },
  { id: 't4', title: 'Learn reduce()', done: false, priority: 'medium' },
];

// ---------------------------------------------------------------
// The basics
// ---------------------------------------------------------------
const remaining = tasks.filter((task) => !task.done);
console.log('Remaining:', remaining.map((t) => t.title));

const highPriority = tasks.filter((task) => task.priority === 'high');
console.log('High priority:', highPriority.map((t) => t.title));

// Combine conditions with && and ||
const urgentTodo = tasks.filter((t) => !t.done && t.priority === 'high');
console.log('Urgent and not done:', urgentTodo.map((t) => t.title));

// ---------------------------------------------------------------
// Immutable "remove an item" — the React state pattern
// ---------------------------------------------------------------
// Keep every task whose id is NOT the one we want to delete.
const withoutT2 = tasks.filter((task) => task.id !== 't2');
console.log('After delete:', withoutT2.map((t) => t.id)); // ['t1', 't3', 't4']
console.log('Original still has', tasks.length, 'tasks'); // 4

// ---------------------------------------------------------------
// Search box filtering (you'll build this with TextInput later)
// ---------------------------------------------------------------
const search = 'LEARN';
const matches = tasks.filter((t) =>
  t.title.toLowerCase().includes(search.trim().toLowerCase())
);
console.log(`Matches for "${search}":`, matches.map((t) => t.title));

// ---------------------------------------------------------------
// Removing empty values with filter(Boolean)
// ---------------------------------------------------------------
// Boolean(x) is false for '', 0, null, undefined, NaN, false.
const tags = ['react', '', null, 'expo', undefined];
console.log('Clean tags:', tags.filter(Boolean)); // ['react', 'expo']

// ---------------------------------------------------------------
// Cousins of filter
// ---------------------------------------------------------------
// find: the FIRST matching item (or undefined), not an array
const firstOpen = tasks.find((t) => !t.done);
console.log('First open task:', firstOpen?.title);

// findIndex: its position (or -1)
console.log('Index of t3:', tasks.findIndex((t) => t.id === 't3')); // 2

// some: is AT LEAST ONE item matching? (true/false)
console.log('Any high priority left?', tasks.some((t) => !t.done && t.priority === 'high'));

// every: do ALL items match? (true/false)
console.log('All done?', tasks.every((t) => t.done)); // false

// ---------------------------------------------------------------
// Chaining: filter first, then map
// ---------------------------------------------------------------
// Each method returns a new array, so you can call the next one on it.
const todoLabels = tasks
  .filter((t) => !t.done)
  .map((t) => `[${t.priority.toUpperCase()}] ${t.title}`);
console.log('Todo labels:', todoLabels);
