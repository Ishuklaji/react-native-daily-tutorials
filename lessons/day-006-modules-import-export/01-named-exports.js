// Day 6, part 1: named exports and imports
// Run with:  node 01-named-exports.js
//
// Named imports use curly braces, and the names must MATCH
// the names that were exported (just like object destructuring on Day 4).

import { add, multiply, withTax, TAX_RATE } from './utils/math.js';

console.log('add(2, 3)        =', add(2, 3)); // 5
console.log('multiply(4, 5)   =', multiply(4, 5)); // 20
console.log(`TAX_RATE         = ${TAX_RATE * 100}%`); // 20%
console.log('withTax(9.99)    =', withTax(9.99)); // 11.99

// ---------------------------------------------------------------
// Renaming with `as` (useful when two modules export the same name)
// ---------------------------------------------------------------
import { subtract as minus, average } from './utils/math.js';
console.log('minus(10, 4)     =', minus(10, 4)); // 6
console.log('average([2,4,9]) =', average([2, 4, 9])); // 5

// ---------------------------------------------------------------
// Import EVERYTHING as one namespace object with `* as`
// ---------------------------------------------------------------
import * as MathUtils from './utils/math.js';
console.log('Exported names:', Object.keys(MathUtils));
console.log('MathUtils.add(1, 1) =', MathUtils.add(1, 1)); // 2

// roundTo2 was NOT exported, so it simply isn't there:
console.log('MathUtils.roundTo2 =', MathUtils.roundTo2); // undefined

// ---------------------------------------------------------------
// Imports are READ-ONLY bindings
// ---------------------------------------------------------------
try {
  // eslint-disable-next-line no-import-assign
  MathUtils.TAX_RATE = 0.5; // not allowed: modules decide their own exports
} catch (error) {
  console.log('Cannot reassign an import:', error.constructor.name);
}

// Note: all `import` statements are "hoisted": Node loads every imported
// module before running any code in this file, even the imports we wrote
// halfway down. Convention is still to keep them all at the TOP.
