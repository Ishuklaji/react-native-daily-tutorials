// utils/counter.js: shows that a module's top-level code runs ONCE.
// No matter how many files import it, they all share the same instance.

console.log('  [counter.js] module code is running (you will see this only once)');

let count = 0; // private module-level state

export const increment = () => {
  count += 1;
  return count;
};

export const getCount = () => count;
