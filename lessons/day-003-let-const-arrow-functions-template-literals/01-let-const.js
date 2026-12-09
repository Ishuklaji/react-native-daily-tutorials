// Day 3, part 1: let and const (and why we no longer use var)
// Run with:  node 01-let-const.js

// ---------------------------------------------------------------
// const: the binding can't be reassigned. Use it by default.
// ---------------------------------------------------------------
const appName = 'TaskBuddy';
console.log('App name:', appName);

// appName = 'Other'; // ❌ TypeError: Assignment to constant variable.

// const does NOT make objects/arrays immutable. You can still change
// what is INSIDE them, you just can't point the name at a new value.
const user = { name: 'Ada', level: 1 };
user.level = 2; // ✅ allowed: mutating a property
console.log('User after level up:', user);

const tags = ['js'];
tags.push('react-native'); // ✅ allowed: mutating the array
console.log('Tags:', tags);

// ---------------------------------------------------------------
// let: the binding CAN be reassigned. Use it only when you need to.
// ---------------------------------------------------------------
let score = 0;
score = score + 10;
score += 5;
console.log('Score:', score); // 15

// ---------------------------------------------------------------
// Block scope: let/const live only inside the nearest { ... }
// ---------------------------------------------------------------
if (score > 10) {
  const message = 'High score!';
  console.log(message);
}
// console.log(message); // ❌ ReferenceError: message is not defined

// ---------------------------------------------------------------
// Why not var? var is FUNCTION-scoped and leaks out of blocks.
// ---------------------------------------------------------------
if (true) {
  var leaky = 'I escaped the if block';
}
console.log(leaky); // works, which is usually a bug waiting to happen

// The classic var-in-a-loop bug: every callback sees the SAME i.
const varCallbacks = [];
for (var i = 0; i < 3; i++) {
  varCallbacks.push(function () {
    return i;
  });
}
console.log('var loop:', varCallbacks.map((fn) => fn())); // [3, 3, 3]

// With let, each loop iteration gets its OWN j.
const letCallbacks = [];
for (let j = 0; j < 3; j++) {
  letCallbacks.push(function () {
    return j;
  });
}
console.log('let loop:', letCallbacks.map((fn) => fn())); // [0, 1, 2]

// ---------------------------------------------------------------
// Temporal dead zone: let/const exist from the start of the block
// but can't be used before the line that declares them.
// ---------------------------------------------------------------
try {
  console.log(early); // ❌ throws
  const early = 'too late';
} catch (err) {
  console.log('TDZ error:', err.constructor.name, '-', err.message);
}
