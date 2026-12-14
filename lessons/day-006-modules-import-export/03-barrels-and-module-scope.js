// Day 6, part 3: barrel files, module scope and "runs once"
// Run with:  node 03-barrels-and-module-scope.js

// This line is written BEFORE the imports, yet counter.js prints first:
// every imported module is loaded and run before this file's own code.
console.log('First line of this file (notice counter.js already printed above)');

// One import line instead of three, thanks to utils/index.js
import { add, formatPrice, formatPercent, TAX_RATE, increment, getCount } from './utils/index.js';

// counter.js is imported a SECOND time, directly. Its top-level
// console.log still only runs once: modules are cached.
import { increment as incrementDirect } from './utils/counter.js';

console.log(formatPrice(add(3, 4.5))); // $7.50
console.log('Tax:', formatPercent(TAX_RATE)); // 20%

// Both imports point at the SAME module instance, so they share `count`.
increment(); // 1
increment(); // 2
incrementDirect(); // 3
console.log('Shared count =', getCount()); // 3

// The module's private `count` variable is not reachable from here:
console.log('typeof count =', typeof count); // 'undefined'

// ---------------------------------------------------------------
// Bonus: the OLD way (CommonJS). You'll still see it in config files
// such as babel.config.js and metro.config.js:
//
//   const path = require('path');        // instead of import
//   module.exports = { add, subtract };  // instead of export
//
// In your app code (App.js, components, utils) always use import/export.
// ---------------------------------------------------------------
