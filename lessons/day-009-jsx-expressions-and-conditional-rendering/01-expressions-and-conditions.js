// Day 9: JSX expressions and conditional rendering, in plain JavaScript.
// Run with: node 01-expressions-and-conditions.js
//
// Yesterday you saw that JSX turns into function calls, and that the
// value inside { } becomes a "child" of the element. Today's rules all come
// from one question: WHAT VALUE does the expression inside { } produce?
// This file answers that question with plain JS, no React needed.

// ---------------------------------------------------------------------------
// 1. A tiny fake renderer that follows React's rules for children:
//    - strings and numbers are SHOWN
//    - true, false, null and undefined are IGNORED (render nothing)
//    - arrays are rendered item by item
//    - plain objects are NOT allowed (React throws an error)
// ---------------------------------------------------------------------------
function renderChild(value) {
  if (value === null || value === undefined || typeof value === 'boolean') {
    return ''; // nothing on screen
  }
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map(renderChild).join('');
  }
  if (typeof value === 'object' && value.type === 'Text') {
    // Our pretend "element": { type: 'Text', text: '...' }
    return `[${value.text}]`;
  }
  throw new Error('Objects are not valid as a React child: ' + JSON.stringify(value));
}

// Helper so the output is easy to read.
function show(label, value) {
  const rendered = renderChild(value);
  console.log(`${label.padEnd(36)} -> "${rendered}"`);
}

// A pretend <Text> element.
const Text = (text) => ({ type: 'Text', text });

console.log('1) What different values render as:');
show('{"hello"}', 'hello');
show('{42}', 42);
show('{0}', 0); // numbers are shown, INCLUDING zero!
show('{true}', true);
show('{false}', false);
show('{null}', null);
show('{undefined}', undefined);
show('{["a", "b", "c"]}', ['a', 'b', 'c']);
try {
  show('{{ name: "Ada" }}', { name: 'Ada' });
} catch (e) {
  console.log(`{{ name: "Ada" }}                    -> ERROR: ${e.message}`);
}

// ---------------------------------------------------------------------------
// 2. Expressions vs statements
//    Only EXPRESSIONS (things that produce a value) can go inside { }.
// ---------------------------------------------------------------------------
console.log('\n2) Expressions you can put inside { }:');
const user = { firstName: 'Ada', lastName: 'Lovelace', points: 1250 };
show('{user.firstName}', user.firstName);
show('{`${first} ${last}`}', `${user.firstName} ${user.lastName}`);
show('{user.points * 2}', user.points * 2);
show('{user.points.toLocaleString("en-US")}', user.points.toLocaleString('en-US'));
show('{Math.round(4.6)}', Math.round(4.6));
show('{formatName(user)}', formatName(user)); // calling a function is an expression
function formatName(u) {
  return u.lastName.toUpperCase() + ', ' + u.firstName;
}
// These are STATEMENTS and would be a syntax error inside { }:
//   { if (x) { ... } }    { for (...) { ... } }    { const y = 1 }

// ---------------------------------------------------------------------------
// 3. The three conditional tools
// ---------------------------------------------------------------------------
console.log('\n3a) Ternary  cond ? A : B  (choose between two things):');
for (const isLoggedIn of [true, false]) {
  show(`isLoggedIn = ${isLoggedIn}`, isLoggedIn ? Text('Welcome back!') : Text('Please log in'));
}

console.log('\n3b) Logical AND  cond && A  (show A or nothing):');
for (const hasNewMessages of [true, false]) {
  show(`hasNewMessages = ${hasNewMessages}`, hasNewMessages && Text('You have mail'));
}

console.log('\n3c) ?? and ||  (fallback values):');
const nickname = '';
show('{nickname || "Anonymous"}', nickname || 'Anonymous'); // '' is falsy -> fallback
show('{nickname ?? "Anonymous"}', nickname ?? 'Anonymous'); // '' is not null -> kept
const score = 0;
show('{score || "No score"}', score || 'No score'); // 0 is falsy -> wrong fallback!
show('{score ?? "No score"}', score ?? 'No score'); // 0 kept, correct

// ---------------------------------------------------------------------------
// 4. THE classic bug: a number on the left of &&
//    `a && b` returns `a` when a is falsy. If a is 0, you get 0... and
//    React renders numbers. In React Native that stray 0 outside a <Text>
//    even crashes the app ("Text strings must be rendered within a <Text>").
// ---------------------------------------------------------------------------
console.log('\n4) The "0 &&" bug:');
for (const count of [3, 0]) {
  show(`count = ${count}:  count && <Badge>`, count && Text(`${count} new`));
  show(`count = ${count}:  count > 0 && <Badge>`, count > 0 && Text(`${count} new`));
}

// ---------------------------------------------------------------------------
// 5. When there are more than two cases: use a function with if / switch,
//    or a lookup object. Both run BEFORE the JSX, where statements are fine.
// ---------------------------------------------------------------------------
console.log('\n5a) if / else in a helper function:');
function weatherMessage(temp) {
  if (temp < 0) return Text('Freezing! 🥶');
  if (temp < 15) return Text('Bring a jacket 🧥');
  if (temp < 25) return Text('Nice day 🙂');
  return Text('Hot! 🥵');
}
for (const t of [-3, 10, 20, 31]) show(`temp = ${t}`, weatherMessage(t));

console.log('\n5b) Lookup object:');
const PLAN_LABELS = {
  free: 'Free plan',
  pro: 'Pro ⭐',
  team: 'Team 👥',
};
for (const plan of ['free', 'pro', 'team', 'unknown']) {
  // ?? gives a fallback when the key doesn't exist
  show(`plan = "${plan}"`, Text(PLAN_LABELS[plan] ?? 'Unknown plan'));
}

console.log('\n5c) Early return (a component can return null = render nothing):');
function Banner(isVisible) {
  if (!isVisible) return null; // nothing on screen
  return Text('📣 Sale ends today');
}
show('Banner(true)', Banner(true));
show('Banner(false)', Banner(false));
