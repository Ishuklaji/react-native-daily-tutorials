// Day 5 · Exercise 1 solution: grades report with filter, map, reduce and some.
// Run with: node solutions/exercise-1.js

const students = [
  { name: 'Ada', score: 92 },
  { name: 'Grace', score: 78 },
  { name: 'Linus', score: 55 },
  { name: 'Margaret', score: 88 },
];

// filter keeps the students we want, map turns each one into just a name.
const topNames = students.filter((s) => s.score >= 80).map((s) => s.name);

// reduce adds up all scores; divide by the count for the average.
const average = students.reduce((sum, s) => sum + s.score, 0) / students.length;

// some returns true as soon as ONE element passes the test.
const anyoneFailed = students.some((s) => s.score < 60);

console.log(`80 or more: ${topNames.join(', ')}`); // Ada, Margaret
console.log(`Class average: ${average.toFixed(1)}`); // 78.3
console.log(`Anyone failed? ${anyoneFailed ? 'Yes' : 'No'}`); // Yes
