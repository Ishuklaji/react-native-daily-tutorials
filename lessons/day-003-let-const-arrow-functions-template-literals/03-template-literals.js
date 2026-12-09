// Day 3, part 3: template literals
// Run with:  node 03-template-literals.js

const name = 'Ada';
const tasksLeft = 3;

// Old way: string concatenation with +
const oldWay = 'Hi ' + name + ', you have ' + tasksLeft + ' tasks left.';

// New way: backticks and ${ ... } placeholders
const newWay = `Hi ${name}, you have ${tasksLeft} tasks left.`;

console.log(oldWay);
console.log(newWay);
console.log('Same result?', oldWay === newWay); // true

// ---------------------------------------------------------------
// Any expression works inside ${ }
// ---------------------------------------------------------------
const price = 19.5;
const qty = 3;
console.log(`Total: $${(price * qty).toFixed(2)}`); // Total: $58.50
console.log(`You have ${tasksLeft} task${tasksLeft === 1 ? '' : 's'} left`);
console.log(`Name in caps: ${name.toUpperCase()}`);

// Calling an arrow function inside a template literal
const formatMinutes = (mins) => `${Math.floor(mins / 60)}h ${mins % 60}m`;
console.log(`Study time today: ${formatMinutes(135)}`); // 2h 15m

// ---------------------------------------------------------------
// Multi-line strings: newlines inside backticks are kept
// ---------------------------------------------------------------
const receipt = `
Receipt
-------
Item:  Coffee x${qty}
Total: $${(price * qty).toFixed(2)}
`;
console.log(receipt);

// ---------------------------------------------------------------
// Real-world RN uses: building URLs and dynamic style keys
// ---------------------------------------------------------------
const BASE_URL = 'https://api.example.com'; // placeholder URL
const userId = 7;
const page = 2;
const url = `${BASE_URL}/users/${userId}/posts?page=${page}`;
console.log('Fetch URL:', url); // fetch() is covered on Day 7 and in Phase 3

// Safer when values come from users: encode them.
const search = 'react native & expo';
console.log(`${BASE_URL}/search?q=${encodeURIComponent(search)}`);

// ---------------------------------------------------------------
// Gotcha: ${ } only works inside BACKTICKS, not quotes
// ---------------------------------------------------------------
console.log('Hi ${name}'); // prints literally: Hi ${name}
console.log(`Hi ${name}`); // prints: Hi Ada
