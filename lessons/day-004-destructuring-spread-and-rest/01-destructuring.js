// Day 4, part 1: destructuring objects and arrays
// Run with:  node 01-destructuring.js

// ---------------------------------------------------------------
// Object destructuring: pull properties out into variables BY NAME
// ---------------------------------------------------------------
const user = { name: 'Ada', level: 3, city: 'London' };

// Old way: one line per property
const oldName = user.name;
const oldLevel = user.level;
console.log('Old way:', oldName, oldLevel);

// New way: one line, names must match the property names
const { name, level } = user;
console.log('Destructured:', name, level); // Ada 3

// Order doesn't matter for objects, only the names do
const { city, name: sameName } = user;
console.log('City first:', city, sameName);

// ---------------------------------------------------------------
// Renaming with a colon:  { propertyName: newVariableName }
// ---------------------------------------------------------------
const { level: userLevel } = user;
console.log('Renamed level:', userLevel); // 3
// console.log(level) still works because we declared it above,
// but there is NO variable called "propertyName" created here.

// ---------------------------------------------------------------
// Default values: used only when the property is undefined
// ---------------------------------------------------------------
const settings = { theme: 'dark' };
const { theme = 'light', fontSize = 16 } = settings;
console.log('Theme:', theme, '| fontSize:', fontSize); // dark | 16

// Defaults apply to undefined, NOT to null
const { avatar = 'default.png' } = { avatar: null };
console.log('Avatar (null is kept):', avatar); // null

// ---------------------------------------------------------------
// Nested destructuring
// ---------------------------------------------------------------
const order = {
  id: 42,
  customer: { firstName: 'Grace', address: { zip: '10001' } },
};
const {
  id,
  customer: {
    firstName,
    address: { zip },
  },
} = order;
console.log('Order', id, 'for', firstName, 'zip', zip);
// Note: "customer" and "address" are NOT variables here, only paths.

// Safer for data that may be missing: provide a default object
const emptyOrder = { id: 7 };
const { customer: { firstName: maybeName } = {} } = emptyOrder;
console.log('Missing customer name:', maybeName); // undefined, no crash

// ---------------------------------------------------------------
// Array destructuring: pull values out BY POSITION
// ---------------------------------------------------------------
const rgb = [255, 128, 0];
const [red, green, blue] = rgb;
console.log('RGB:', red, green, blue);

// Skip items with empty slots
const [first, , third] = ['a', 'b', 'c'];
console.log('First and third:', first, third); // a c

// Defaults work for arrays too
const [x = 0, y = 0] = [10];
console.log('Point:', x, y); // 10 0

// Swap two variables without a temp variable
let left = 'L';
let right = 'R';
[left, right] = [right, left];
console.log('Swapped:', left, right); // R L

// ---------------------------------------------------------------
// This is exactly how useState works!
// useState returns an ARRAY of two things: [value, setter].
// We destructure it and choose our own names.
// ---------------------------------------------------------------
function fakeUseState(initial) {
  let value = initial;
  const setValue = (next) => {
    value = next;
    console.log('  (fake) state set to', value);
  };
  return [value, setValue];
}

const [count, setCount] = fakeUseState(0);
console.log('count starts at', count);
setCount(1);

// ---------------------------------------------------------------
// Destructuring in function parameters (this is how React props work)
// ---------------------------------------------------------------
const describe = ({ name, level = 1 }) => `${name} is level ${level}`;
console.log(describe(user)); // Ada is level 3
console.log(describe({ name: 'Linus' })); // Linus is level 1

// Gotcha: calling describe() with NOTHING crashes, because you can't
// destructure undefined. Give the parameter a default of {}:
const safeDescribe = ({ name = 'Guest', level = 1 } = {}) => `${name} is level ${level}`;
console.log(safeDescribe()); // Guest is level 1
