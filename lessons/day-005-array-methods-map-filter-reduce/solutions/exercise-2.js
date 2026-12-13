// Day 5 · Exercise 2 solution: group words by first letter with reduce.
// Run with: node solutions/exercise-2.js

const words = ['apple', 'avocado', 'banana', 'blueberry', 'cherry', 'apricot'];

const groups = words.reduce((acc, word) => {
  const letter = word[0];
  // Copy the accumulator and the group so we never mutate (same habit as React state).
  return { ...acc, [letter]: [...(acc[letter] ?? []), word] };
}, {});

console.log(groups);
// { a: [ 'apple', 'avocado', 'apricot' ], b: [ 'banana', 'blueberry' ], c: [ 'cherry' ] }

Object.keys(groups)
  .map((letter) => `${letter}: ${groups[letter].length} word${groups[letter].length === 1 ? '' : 's'}`)
  .forEach((line) => console.log(line));
// a: 3 words
// b: 2 words
// c: 1 word
