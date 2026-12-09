# Day 3: Modern JS: let/const, arrow functions, template literals

You've set up Expo (Day 1) and learned how to read logs and errors (Day 2). Before we go deeper into React Native, we're spending Days 3–7 on the **modern JavaScript** that every React Native file uses. If you've ever looked at an RN example and wondered what `const`, `=>` or `` `${...}` `` mean, today answers that.

These features come from **ES2015 (ES6)** and later. Expo and Metro support them all, so you can use them anywhere in your app.

## How to run today's examples

Today's main examples are plain JavaScript files. You run them with Node, no phone needed:

```bash
cd lessons/day-003-let-const-arrow-functions-template-literals
node 01-let-const.js
node 02-arrow-functions.js
node 03-template-literals.js
```

There's also an [`App.js`](App.js) that uses the same features inside a real React Native screen. Paste it into your playground app and run `npx expo start` like on Day 1.

## Key concepts

### 1. `const` and `let` (goodbye `var`)

| Keyword | Can reassign? | Scope | When to use |
|---|---|---|---|
| `const` | ❌ No | Block `{ }` | **Default choice**: most values never get reassigned |
| `let` | ✅ Yes | Block `{ }` | Counters, values that change in a loop or `if` |
| `var` | ✅ Yes | Whole function | Don't. It's legacy and causes bugs |

```js
const appName = 'TaskBuddy'; // never changes
let score = 0;               // will change
score += 5;
```

**`const` is not "frozen".** It stops you pointing the name at a new value, but you can still change what's *inside* an object or array:

```js
const user = { name: 'Ada', level: 1 };
user.level = 2;      // ✅ fine
user = { name: 'X' } // ❌ TypeError: Assignment to constant variable
```

This matters a lot in React: on Day 31+ you'll learn that you should **not** mutate state objects like this even though JavaScript allows it.

**Block scope** means a `let`/`const` declared inside `{ }` only exists there. `var` ignores blocks and leaks out, which leads to the famous loop bug shown in [`01-let-const.js`](01-let-const.js): with `var`, three callbacks all print `3`; with `let`, they print `0, 1, 2`.

### 2. Arrow functions

Arrow functions are a shorter way to write functions:

```js
function add(a, b) { return a + b; } // classic
const add = (a, b) => { return a + b; }; // arrow with a body
const add = (a, b) => a + b;             // arrow with implicit return
```

The rules:

- **No braces → implicit return.** The expression after `=>` is returned.
- **Braces → you need `return`.** Forgetting it returns `undefined`.
- **One parameter** → parentheses are optional: `n => n * 2` (most codebases keep them).
- **No parameters** → `() => 'Hi'`.
- **Returning an object** → wrap it in parentheses: `() => ({ name: 'Ada' })`.

**Why they're everywhere in React Native:**

```js
<Button title="Save" onPress={() => save(item)} />   // event handlers
const handleReset = () => setDone(0);               // handlers in components
items.map((item) => <Text key={item.id}>{item.name}</Text>) // callbacks (Days 5 & 10)
const Badge = ({ text }) => <Text>{text}</Text>;    // components themselves
```

**`this` is different.** Arrow functions don't get their own `this`; they borrow it from the surrounding code. That's why they work so well as callbacks, and why you shouldn't use them as object methods that rely on `this`. Modern React uses function components and hooks, so you'll rarely touch `this` at all, but it's good to know why the rule exists.

### 3. Template literals

Use backticks `` ` `` instead of quotes, and put any expression inside `${ }`:

```js
const name = 'Ada';
const tasksLeft = 3;

'Hi ' + name + ', you have ' + tasksLeft + ' tasks left.'; // old
`Hi ${name}, you have ${tasksLeft} tasks left.`;           // new
```

Anything that produces a value can go inside `${ }`: math, function calls, the ternary operator:

```js
`Total: $${(price * qty).toFixed(2)}`
`${count} task${count === 1 ? '' : 's'}`
```

Template literals can also span **multiple lines** and are perfect for building URLs:

```js
const url = `${BASE_URL}/users/${userId}/posts?page=${page}`;
```

## Code walkthrough

- [`01-let-const.js`](01-let-const.js): `const` vs `let`, mutating a `const` object, block scope, the `var` loop bug, and the "temporal dead zone" (using a variable before its declaration line throws a `ReferenceError`).
- [`02-arrow-functions.js`](02-arrow-functions.js): the same function three ways, implicit returns, the object-return gotcha (`makeUserWrong` returns `undefined`!), arrows as callbacks, and how `this` behaves.
- [`03-template-literals.js`](03-template-literals.js): interpolation, expressions inside `${ }`, pluralization, multi-line strings, and building URLs (with `encodeURIComponent` for user input).
- [`App.js`](App.js): all three ideas in a small RN screen:
  - `APP_NAME` and `GOAL` are `const` constants outside the component.
  - `progressLabel` is an arrow helper that returns a template literal like `"2 of 5 tasks done (40%)"`.
  - `Badge` is a component written as an arrow function. Notice the **parentheses** around the JSX for a multi-line implicit return.
  - `handleComplete` uses `let next` because it may be reset to `0`.
  - The Reset button uses an **inline arrow** in `onPress`.

> Why `onPress={() => handleReset()}` and not `onPress={handleReset()}`? The second one **calls** the function immediately during render. You want to pass a function that React Native calls *later*, on press. `onPress={handleReset}` also works.

## Common mistakes and tips

- **Using `let` "just in case".** Start with `const`; switch to `let` only when your editor/linter (or a `TypeError`) tells you that you reassign it.
- **Thinking `const` makes objects immutable.** It doesn't. Use `Object.freeze()` if you truly need that (rare).
- **Forgetting `return` in an arrow with braces:** `(n) => { n * 2 }` returns `undefined`.
- **Returning an object literal without parentheses:** `() => { name: 'Ada' }` returns `undefined`. Write `() => ({ name: 'Ada' })`.
- **Using `${ }` in normal quotes:** `'Hi ${name}'` prints literally. Use backticks.
- **Calling instead of passing a handler:** `onPress={doThing()}` runs on every render. Use `onPress={doThing}` or `onPress={() => doThing(arg)}`.
- **Floating-point surprises:** `12 * 1.2` prints `14.399999999999999`. Use `.toFixed(2)` when displaying money.

## Exercises

1. **Refactor:** rewrite this using `const`/`let`, an arrow function and a template literal:
   ```js
   var greet = function (first, last) {
     return 'Welcome, ' + first + ' ' + last + '!';
   };
   ```
2. **Plural helper:** write an arrow function `plural(count, word)` that returns `"1 apple"`, `"3 apples"`, and `"0 apples"`. Use it in `App.js` to replace the inline pluralization in `progressLabel`.
3. **Countdown screen:** in `App.js`, add a third button "Undo" that decreases `done` by 1 (never below 0). Use a `let` variable, then show the last action with a template literal such as ``Last action: undo at ${new Date().toLocaleTimeString()}``.

**Tomorrow (Day 4):** Modern JS: destructuring, spread and rest.
