// utils/math.js: a module with NAMED exports.
// Every `export` in front of a declaration makes that name available
// to other files. Anything WITHOUT `export` stays private to this file.

export const TAX_RATE = 0.2;

export function add(a, b) {
  return a + b;
}

export const multiply = (a, b) => a * b;

// Private helper: no `export`, so no other file can import it.
const roundTo2 = (n) => Math.round(n * 100) / 100;

export const withTax = (price) => roundTo2(price * (1 + TAX_RATE));

// You can also export a list of names at the bottom of a file
// instead of (or as well as) writing `export` in front of each one.
const subtract = (a, b) => a - b;
const average = (numbers) =>
  numbers.length === 0 ? 0 : numbers.reduce((sum, n) => sum + n, 0) / numbers.length;

export { subtract, average };
