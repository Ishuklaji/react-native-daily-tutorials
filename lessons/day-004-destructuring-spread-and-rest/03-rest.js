// Day 4, part 3: the rest syntax (...)
// Run with:  node 03-rest.js
//
// Same three dots, opposite job:
//   spread  = UNPACK values  (on the right side / in a call)
//   rest    = COLLECT values (on the left side / in parameters)

// ---------------------------------------------------------------
// Rest parameters: collect any number of arguments into an array
// ---------------------------------------------------------------
const sum = (...numbers) => {
  // numbers is a real array
  let total = 0;
  for (const n of numbers) total += n;
  return total;
};
console.log('sum():', sum()); // 0
console.log('sum(1, 2, 3):', sum(1, 2, 3)); // 6

// Mix fixed parameters with rest. Rest must be LAST.
const logWithTag = (tag, ...messages) => {
  console.log(`[${tag}]`, messages.join(' '));
};
logWithTag('INFO', 'App', 'started', 'fine');
// const bad = (...items, last) => {}; // ❌ SyntaxError: Rest parameter must be last

// ---------------------------------------------------------------
// Rest in array destructuring: "the first one, and the rest"
// ---------------------------------------------------------------
const queue = ['Ada', 'Grace', 'Linus', 'Margaret'];
const [next, ...waiting] = queue;
console.log('Now serving:', next); // Ada
console.log('Still waiting:', waiting); // ['Grace', 'Linus', 'Margaret']

// ---------------------------------------------------------------
// Rest in object destructuring: pick some, keep the others
// ---------------------------------------------------------------
const user = { id: 1, name: 'Ada', password: 'secret123', email: 'ada@example.com' };

// Remove a property WITHOUT mutating the original
const { password, ...publicUser } = user;
console.log('Safe to display:', publicUser); // no password
console.log('Original still has it:', 'password' in user); // true

// ---------------------------------------------------------------
// The React Native pattern: pull out some props, pass the rest on
// ---------------------------------------------------------------
// Imagine a wrapper component around <Text>. It handles "variant"
// itself and forwards every other prop (style, numberOfLines, onPress...)
// to the real Text. We simulate it with plain objects here.
function FakeTitle({ variant = 'normal', children, ...otherProps }) {
  const size = variant === 'big' ? 28 : 18;
  return { component: 'Text', fontSize: size, children, ...otherProps };
}

console.log(
  FakeTitle({ variant: 'big', children: 'Hello', numberOfLines: 1, testID: 'title' })
);

// ---------------------------------------------------------------
// Spread + rest together: an immutable "remove key" helper
// ---------------------------------------------------------------
const omit = (obj, key) => {
  // Computed property name in destructuring: [key]: _ignored
  const { [key]: _ignored, ...rest } = obj;
  return rest;
};
console.log('Without email:', omit(user, 'email'));
