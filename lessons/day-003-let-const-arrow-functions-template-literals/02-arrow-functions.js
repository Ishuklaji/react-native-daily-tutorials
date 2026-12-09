// Day 3, part 2: arrow functions
// Run with:  node 02-arrow-functions.js

// ---------------------------------------------------------------
// The same function written three ways
// ---------------------------------------------------------------
function addClassic(a, b) {
  return a + b;
}

const addExpression = function (a, b) {
  return a + b;
};

const addArrow = (a, b) => {
  return a + b;
};

console.log(addClassic(2, 3), addExpression(2, 3), addArrow(2, 3)); // 5 5 5

// ---------------------------------------------------------------
// Shorter forms
// ---------------------------------------------------------------

// Implicit return: no braces → the expression is returned automatically.
const double = (n) => n * 2;

// One parameter: parentheses are optional (Prettier keeps them by default).
const triple = n => n * 3;

// No parameters: empty parentheses are required.
const sayHi = () => 'Hi!';

console.log(double(4), triple(4), sayHi()); // 8 12 Hi!

// Returning an OBJECT with an implicit return: wrap it in parentheses,
// otherwise the { } is read as a function body.
const makeUserWrong = (name) => { name: name }; // returns undefined!
const makeUser = (name) => ({ name, createdAt: 'today' });

console.log('wrong:', makeUserWrong('Ada')); // undefined
console.log('right:', makeUser('Ada'));      // { name: 'Ada', createdAt: 'today' }

// Multi-line implicit return (very common in React Native JSX, see App.js):
const describe = (user) => (
  user.name + ' joined ' + user.createdAt
);
console.log(describe(makeUser('Grace')));

// ---------------------------------------------------------------
// Arrow functions as callbacks: the main reason they are everywhere
// ---------------------------------------------------------------
const prices = [5, 12, 8];
const withTax = prices.map((p) => p * 1.2); // map is covered on Day 5
console.log('With tax:', withTax);

setTimeout(() => console.log('(this ran later, after the rest of the file)'), 0);

// ---------------------------------------------------------------
// `this`: arrows do NOT get their own `this`. They use the `this`
// of the surrounding code. Regular functions get a new `this`.
// ---------------------------------------------------------------
const timer = {
  seconds: 0,
  startRegular() {
    // A regular function callback gets its own `this` (not `timer`).
    [1].forEach(function () {
      console.log('regular callback this.seconds =', this && this.seconds); // undefined
    });
  },
  startArrow() {
    // The arrow callback uses `this` from startArrow, which IS `timer`.
    [1].forEach(() => {
      this.seconds += 1;
      console.log('arrow callback this.seconds =', this.seconds); // 1
    });
  },
};
timer.startRegular();
timer.startArrow();

// Because of that, don't use an arrow function as an object METHOD
// that needs `this`:
const counter = {
  value: 42,
  broken: () => this.value, // `this` here is NOT counter
  works() {
    return this.value;
  },
};
console.log('broken method:', counter.broken()); // undefined
console.log('working method:', counter.works()); // 42
