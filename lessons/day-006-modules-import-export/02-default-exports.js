// Day 6, part 2: default exports
// Run with:  node 02-default-exports.js
//
// A default import has NO curly braces, and you pick the name.

import formatPrice from './utils/formatPrice.js';
import showMoney from './utils/formatPrice.js'; // same function, different local name

console.log(formatPrice(4.5)); // $4.50
console.log(formatPrice(12, '€')); // €12.00
console.log('Same function?', formatPrice === showMoney); // true

// ---------------------------------------------------------------
// Default + named from the same file in ONE import line
// ---------------------------------------------------------------
import formatPriceAgain, { formatPercent } from './utils/formatPrice.js';
console.log(formatPriceAgain(0.99), 'with', formatPercent(0.2), 'tax');

// This is exactly the shape of the line at the top of every React file:
//   import React, { useState } from 'react';
//          ^default  ^named

// ---------------------------------------------------------------
// The classic mix-up: braces on a default export
// ---------------------------------------------------------------
// import { formatPrice } from './utils/formatPrice.js';
//   -> SyntaxError: The requested module does not provide an export
//      named 'formatPrice'
// Default exports are imported WITHOUT braces. Named exports WITH braces.

// ---------------------------------------------------------------
// When to use which?
// ---------------------------------------------------------------
console.log(`
Rule of thumb:
  - default export  -> the ONE main thing of a file (e.g. a screen component)
  - named exports   -> several related helpers/constants from one file
`);
