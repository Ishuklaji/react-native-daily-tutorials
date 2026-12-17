# Day 9: JSX expressions and conditional rendering

Yesterday (Day 8) you learned that JSX is just JavaScript in disguise, and that curly braces `{ }` mean "evaluate this JavaScript expression". Today you'll find out exactly **what you can put inside those braces**, what each kind of value shows on screen, and how to **show different UI depending on conditions**: logged in or out, zero or some messages, hot or cold weather.

Real apps are full of conditions. A spinner only while loading, an error only when something failed, a badge only when there's something new. You already saw a few of these in Day 7's `{loading && <ActivityIndicator />}`. Today you'll learn every tool for this job and the one bug that trips up almost every beginner.

## How to run today's examples

One plain JavaScript file you run with Node, plus an Expo app.

```bash
cd lessons/day-009-jsx-expressions-and-conditional-rendering
node 01-expressions-and-conditions.js
```

For the app, copy [`App.js`](App.js) **and the [`src/`](src) folder** into your playground app, then run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. Expressions vs statements

An **expression** is any piece of code that **produces a value**. A **statement** is code that **does something** but isn't a value itself.

| Expressions ✅ (allowed in `{ }`) | Statements ❌ (not allowed in `{ }`) |
|---|---|
| `user.name` | `if (x) { ... }` |
| `points * 2` | `for (...) { ... }` |
| `` `Hi ${name}` `` | `const y = 1;` |
| `formatDate(today)` | `switch (plan) { ... }` |
| `isOpen ? 'Open' : 'Closed'` | `return ...` |
| `items.length > 0 && <List />` | |

Why? Remember from Day 8 that `<Text>{x}</Text>` becomes `jsx(Text, { children: x })`. You can pass `points * 2` as a function argument, but you can't pass an `if` statement. Same rule.

The good news: statements are perfectly fine **before the `return`**. That's where you do your thinking; the JSX is where you show the result:

```js
export default function WeatherCard() {
  // Statements: work things out here
  const fahrenheit = Math.round((temp * 9) / 5 + 32);
  const advice = getAdvice(temp);

  // Expressions: show the results here
  return <Text>{temp}°C / {fahrenheit}°F {advice.emoji}</Text>;
}
```

### 2. What each value renders as

When React gets a value inside `{ }`, it follows these rules:

| Value | What appears |
|---|---|
| `'hello'`, `42`, **`0`** | The text: `hello`, `42`, `0` |
| `true`, `false`, `null`, `undefined` | **Nothing** |
| `['a', 'b']` | Each item in turn: `ab` (lists in depth tomorrow) |
| A JSX element `<Text>Hi</Text>` | That element |
| A plain object `{ name: 'Ada' }` | ❌ Error: *Objects are not valid as a React child* |

Two consequences:

- Since `true`/`false`/`null` render nothing, they're perfect for "show nothing". This is what makes `&&` work (concept 4).
- To show a boolean as text, convert it: `{String(isAdmin)}`. To peek at an object while debugging: `{JSON.stringify(user)}`.

Run [`01-expressions-and-conditions.js`](01-expressions-and-conditions.js): it has a tiny renderer that follows these rules and prints what each value turns into.

> **React Native only:** strings and numbers must be inside a `<Text>`. A stray string or number directly inside a `View` crashes with *"Text strings must be rendered within a `<Text>` component"*. Keep this in mind for concept 5.

### 3. The ternary: choose between two things

`condition ? A : B` is an expression that gives `A` when the condition is true and `B` otherwise. Use it when you **always want to show one of two things**:

```js
<Text>{isLoggedIn ? '🟢 Logged in' : '⚪ Logged out'}</Text>

{isLoggedIn ? (
  <Button title="Log out" onPress={...} />
) : (
  <Button title="Log in" onPress={...} />
)}
```

Wrap multi-line JSX in `( )` on each side, like above. Ternaries are great for small differences too:

```js
<Text>{count} message{count === 1 ? '' : 's'}</Text>
<Text style={{ color: isError ? 'red' : 'green' }}>...</Text>
```

### 4. Logical AND: show something or nothing

`condition && A` gives `A` when the condition is true, and the condition itself (`false`) otherwise, which renders nothing:

```js
{loading && <ActivityIndicator />}
{temp >= 30 && <Text>⚠️ Heat warning</Text>}
{isLoggedIn && unreadCount > 0 && <Badge />}   // all must be true
```

Use it when the "else" case is **nothing at all**.

### 5. The `0 &&` bug

This looks correct, but isn't:

```js
// ❌ When unreadCount is 0, this renders 0!
{unreadCount && <Badge />}
```

`a && b` returns `a` when `a` is falsy. `0` is falsy, so the expression's value is `0`, and React **does** render numbers. On the web you'd see a stray "0"; in React Native, a bare `0` inside a `View` crashes the app. The fix is to always give `&&` a **real boolean** on the left:

```js
// ✅
{unreadCount > 0 && <Badge />}
{items.length > 0 && <List />}
{Boolean(unreadCount) && <Badge />}   // also works, but > 0 says what you mean
```

Empty strings happen to be skipped by React, so `{name && <Text>...</Text>}` doesn't crash, but writing `name !== '' &&` or `name.length > 0 &&` makes your intent clear and protects you if `name` later becomes a number.

### 6. Fallback values: `||` vs `??`

Both give a default value, but they disagree about what counts as "missing":

```js
user.nickname || 'not set'   // replaces ANY falsy value: '', 0, false, null, undefined
user.streak ?? 'none'        // replaces ONLY null and undefined
```

If `0` or `''` is a valid value (a score, a count, a streak), use `??`. Otherwise `{score || 'No score'}` will say "No score" for someone who scored zero.

### 7. More than two cases

Nested ternaries (`a ? X : b ? Y : c ? Z : W`) work but are hard to read. Better options:

**A helper function with `if`.** Calling a function is an expression, and inside the function you can use any statement:

```js
function getAdvice(temp) {
  if (temp < 0) return { emoji: '🥶', text: 'Freezing!' };
  if (temp < 15) return { emoji: '🧥', text: 'Bring a jacket.' };
  if (temp < 25) return { emoji: '🙂', text: 'Lovely day.' };
  return { emoji: '🥵', text: 'Hot!' };
}
```

**A JSX variable** set with `if / else` before the `return`:

```js
let greeting;
if (!isLoggedIn) greeting = <Text>Guest</Text>;
else if (unreadCount === 0) greeting = <Text>All caught up ✅</Text>;
else greeting = <Text>{unreadCount} new</Text>;

return <View>{greeting}</View>;
```

**A lookup object** when each case maps to a value:

```js
const PLAN_INFO = {
  free: { label: 'Free', color: '#6b7280' },
  pro: { label: 'Pro ⭐', color: '#7c3aed' },
};
const info = PLAN_INFO[plan] ?? PLAN_INFO.free; // fallback for unknown keys
```

### 8. Early return: render nothing

A component can `return null` to show nothing at all. This "guard clause" is the cleanest way to hide a whole component:

```js
export default function SaleBanner() {
  if (!isSaleDay) return null;
  return <Text>📣 Weekend sale!</Text>;
}
```

### Which tool when?

| Situation | Use |
|---|---|
| Show A or B | Ternary `? :` |
| Show A or nothing | `&&` with a real boolean |
| Default for a missing value | `??` (or `\|\|` if `''`/`0` should also be replaced) |
| Three or more cases | Helper function, JSX variable, or lookup object |
| Hide a whole component | `return null` |

## Code walkthrough

- [`01-expressions-and-conditions.js`](01-expressions-and-conditions.js): a mini renderer that shows what every kind of value turns into, then the ternary, `&&`, `||` vs `??`, the `0 &&` bug side by side with its fix, and the three "more than two cases" patterns.
- The Expo app:
  ```
  App.js                             login state, unread badge, plans (ternary, &&, JSX variable, lookup object)
  src/components/SaleBanner.js       early return with null
  src/components/WeatherCard.js      helper function with if/else, conditional colors, && with a comparison
  src/components/ExpressionsCard.js  what each kind of value renders, || vs ??
  ```
  - **`App.js`** keeps three pieces of state with `useState`. Every time you press a button, React runs `App()` again and every `{ }` is re-evaluated, so the screen always matches the current values. Tap **Log in**, add messages, read them all, switch plans and watch each condition change.
  - The `greeting` variable is chosen with `if / else if / else` **before** the `return`, then dropped into the JSX with `{greeting}`.
  - The unread badge uses `isLoggedIn && unreadCount > 0 && (...)`. Read the comment above it, then try exercise 2.
  - `{plan !== 'free' && ' · thanks for supporting us!'}` shows that `&&` works with strings too, not only JSX.
  - **`WeatherCard.js`** keeps its own `temp` state. `getAdvice(temp)` returns an object, and the JSX uses `advice.emoji`, `advice.text` and `advice.color` (a conditional style!).
  - **`SaleBanner.js`** returns `null` on most days. Change `SALE_DAYS` to see it.
  - **`ExpressionsCard.js`** has no state. Look at the "Visible:" line: four values inside braces and nothing appears after the colon.

Right now each component holds its own data. Tomorrow you'll render whole lists of items, and on Day 22 you'll learn to pass data into components with props.

## Common mistakes and tips

- **"Text strings must be rendered within a `<Text>` component"** after adding a condition: you almost certainly have `{count && ...}` (or another number on the left of `&&`) directly inside a `View`. Use `count > 0 &&`.
- **"Objects are not valid as a React child."** You put an object inside `{ }`, like `{user}` instead of `{user.name}`. A `Date` object is an object too: use `{date.toDateString()}`.
- **"Unexpected token" on `if`.** You tried to write `{ if (...) }` inside JSX. Move the `if` above the `return`, or use a ternary.
- **Ternary missing its `:` part.** `{isOpen ? <Text>Open</Text>}` is a syntax error. If there's no "else", use `&&` instead.
- **Nested ternaries three levels deep.** They work, but nobody (including future you) can read them. Use a helper function or lookup object.
- **`||` eating zeros.** `{score || '-'}` hides a real score of 0. Use `??`.
- **Tip:** `null` is the clearest way to say "nothing" in a ternary: `{isAdmin ? <AdminPanel /> : null}`. It's equivalent to `isAdmin && <AdminPanel />`.
- **Tip:** when a condition gets long, give it a name: `const showBadge = isLoggedIn && unreadCount > 0;` then `{showBadge && <Badge />}`. The JSX reads like a sentence.

## Exercises

1. **Battery indicator:** create `src/components/BatteryCard.js` with its own `level` state (start at 50) and two buttons, −10 and +10. Show the level, a 🔋 or 🪫 emoji using a ternary (low means under 20), a red "Low battery!" warning using `&&` only when the level is under 20, and a "Fully charged ⚡" message only at 100. Bonus: keep the level between 0 and 100 using `Math.min` and `Math.max`.
2. **Trigger the bug:** in `App.js`, change `isLoggedIn && unreadCount > 0 &&` to `isLoggedIn && unreadCount &&`. Log in with 0 messages and read the error Expo shows. Then add one message: it works! Read all messages: it crashes again. Explain in one sentence why, then fix it.
3. **Order status:** make an `OrderStatus` component with a `status` state that cycles through `'placed'`, `'shipped'`, `'delivered'` and `'cancelled'` with a "Next status" button. Use a lookup object to give each status a label, an emoji and a color. Show a "Track package" `Button` only when the status is `'shipped'`, and make the whole component `return null` once it's `'cancelled'`... then think about how the user would ever see it again (that's a hint for why sometimes a message is better than `null`).

**Tomorrow (Day 10):** Rendering lists with map and keys.
