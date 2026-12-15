# Day 7: Modern JS: promises and async/await

Yesterday (Day 6) you split an app into modules with `import` and `export`. Today is the last of the "modern JavaScript" days, and it covers something every real app needs: **doing things that take time**. Examples are loading data from the internet, reading from storage, or waiting for a timer. JavaScript handles these with **promises**, and the nicest way to write them is **`async` / `await`**.

By the end of today you'll know what a promise is, how to chain promises, how to write clean `async` functions with `try/catch`, how to run several requests at once, and you'll build an Expo app that loads real data from the internet with a loading spinner and an error message.

## How to run today's examples

Plain JavaScript files you run with Node, plus a small Expo app.

```bash
cd lessons/day-007-promises-and-async-await
node 01-callbacks-and-promises.js
node 02-async-await.js
node 03-parallel-and-timeouts.js
```

The Node examples use a fake API in [`utils/fakeApi.js`](utils/fakeApi.js), so they work offline. As on Day 6, the tiny [`package.json`](package.json) only turns on `import`/`export` for Node.

For the app, copy [`App.js`](App.js) **and the [`src/`](src) folder** into your playground app, then run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. JavaScript doesn't wait

JavaScript runs on **one thread**. If it stopped and waited for a 2-second network request, your whole app would freeze: no scrolling, no button presses. Instead, slow work is **started now and finished later**:

```js
console.log('A');
setTimeout(() => console.log('C'), 0);
console.log('B');
// A, B, C: the timer callback runs after the current code, even with 0 ms
```

The function you pass to `setTimeout` is a **callback**: "call this back when you're done". Callbacks were the original way to handle async work, but when one step depends on another you end up nesting callbacks inside callbacks ("callback hell").

### 2. Promises: a value that arrives later

A **promise** is an object that stands for a result that isn't ready yet. It is always in one of three states:

```
pending ──resolve(value)──▶ fulfilled   (success, has a value)
        └─reject(error)───▶ rejected    (failure, has an error)
```

Once it's fulfilled or rejected it is **settled**, and it never changes again.

You attach handlers with `.then`, `.catch` and `.finally`:

```js
getUser(3)
  .then((user) => getPosts(user.id)) // return a promise -> the next step waits for it
  .then((posts) => console.log(posts))
  .catch((error) => console.log(error.message)) // handles a failure from ANY step above
  .finally(() => console.log('done')); // always runs: perfect for hiding a spinner
```

You usually *use* promises (from `fetch`, libraries, Expo APIs) rather than create them. When you do need to create one, wrap old callback-style code:

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
```

### 3. async / await: promises that read like normal code

`async`/`await` is just **nicer syntax for promises**. The same chain as above:

```js
async function showUserWithPosts(id) {
  try {
    const user = await getUser(id); // pause this function until it's ready
    const posts = await getPosts(user.id);
    console.log(posts);
  } catch (error) {
    console.log(error.message); // a rejected promise makes `await` throw
  } finally {
    console.log('done');
  }
}
```

Rules to remember:

| Rule | Example |
|---|---|
| `await` only works inside an `async` function (or at the top level of an ES module, not in components) | `async function load() { await ... }` |
| An `async` function **always returns a promise** | `async () => 42` returns `Promise { 42 }` |
| `return x` inside async = resolve with `x` | |
| `throw err` inside async = reject with `err` | |
| `await` on a rejected promise **throws**, so use `try/catch` | |
| `await` only pauses *that* function, never the whole app | |

Arrow functions can be async too: `const loadName = async (id) => (await getUser(id)).name;`. You'll write `onPress={async () => { ... }}` style handlers all the time.

### 4. Sequential vs parallel

Each `await` waits for the previous one. If the requests **don't depend on each other**, start them all at once with **`Promise.all`**:

```js
// Sequential: ~900 ms (300 + 300 + 300)
const a = await getUser(1);
const b = await getUser(2);
const c = await getUser(3);

// Parallel: ~300 ms
const [a2, b2, c2] = await Promise.all([getUser(1), getUser(2), getUser(3)]);

// The everyday pattern: map (Day 5) + Promise.all
const users = await Promise.all(ids.map((id) => getUser(id)));
```

The results come back **in the same order you passed them in**, no matter which finished first.

| Helper | Waits for | Rejects when |
|---|---|---|
| `Promise.all([...])` | all to fulfill | **any one** rejects (fails fast) |
| `Promise.allSettled([...])` | all to settle | never; gives `{ status, value / reason }` for each |
| `Promise.race([...])` | the first to settle | the first to settle was a rejection |
| `Promise.any([...])` | the first to fulfill | all of them reject |

`Promise.race` is handy for **timeouts**: race your request against a timer that rejects. See `withTimeout` in [`03-parallel-and-timeouts.js`](03-parallel-and-timeouts.js).

### 5. fetch: talking to the internet

`fetch` is built into React Native. It returns a promise of a **Response**, and reading the body is *another* promise:

```js
const response = await fetch('https://jsonplaceholder.typicode.com/users');
if (!response.ok) throw new Error(`Server responded with ${response.status}`);
const users = await response.json();
```

Important: `fetch` only rejects when the **network** fails. A `404` or `500` is still a "successful" fetch, so **always check `response.ok`**.

### 6. Async in React Native: loading, error, data

Every screen that loads something needs three pieces of state:

```js
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

const load = async () => {
  setLoading(true);
  setError(null);
  try {
    setData(await fetchUsers());
  } catch (e) {
    setError(e.message);
  } finally {
    setLoading(false);
  }
};
```

Then render a spinner when `loading`, a message when `error`, and the list when you have `data`. Today the loading starts when you press a button. Loading automatically when a screen opens uses the `useEffect` hook, which comes later in the course.

## Code walkthrough

- [`utils/fakeApi.js`](utils/fakeApi.js): a fake server. `getUser` creates a promise by hand with `new Promise((resolve, reject) => ...)`; `getPosts` and `slowWeather` are `async` functions. `wait(ms)` is the promise version of `setTimeout`.
- [`01-callbacks-and-promises.js`](01-callbacks-and-promises.js): the event order of `setTimeout`, a callback example, a pending promise, `.then` chaining, `.catch`, `.finally`, and your own promise (`coinFlip`). Look at the output order: it is not the order the lines are written in.
- [`02-async-await.js`](02-async-await.js): the same chain with `async/await` and `try/catch/finally`, what an async function returns, the forgotten-`await` bug, and why `for...of` waits but `.forEach` doesn't.
- [`03-parallel-and-timeouts.js`](03-parallel-and-timeouts.js): sequential vs `Promise.all` timings (≈900 ms vs ≈300 ms), fail-fast, `allSettled`, `race`, `any`, and a `withTimeout` helper.
- The Expo app:
  ```
  App.js            loading / error / data state, async button handlers
  src/api/users.js  named exports: fetchUsers, fetchUserStats, fetchUsersBroken
  ```
  - `src/api/users.js` keeps all network code in one module (Day 6), checks `response.ok`, and trims the data with destructuring and `map` (Days 4 and 5).
  - `fetchUserStats` loads a user's posts and todos **in parallel** with `Promise.all`.
  - `loadUsers` in `App.js` is the pattern from concept 6. Tap **Simulate error** to see the `catch` branch, and notice the buttons are `disabled` while loading so you can't fire the same request twice.
  - `ActivityIndicator` is React Native's built-in spinner. `ScrollView` lets the list scroll (you'll meet it properly in the layout days).

## Common mistakes and tips

- **Forgetting `await`.** `const user = getUser(1)` gives you a *promise*, so `user.name` is `undefined`. If you see `[object Promise]` or `Promise { <pending> }`, look for a missing `await`.
- **Using `await` outside an `async` function.** You'll get a SyntaxError. Mark the enclosing function `async`.
- **No `try/catch`.** An unhandled rejection in your app shows a red/yellow error box, and the user sees nothing helpful. Always catch, and show a message.
- **Not checking `response.ok`.** `fetch` happily "succeeds" with a 404 page. Check `ok` and throw.
- **`await` inside `.forEach`.** `forEach` ignores the promises its callback returns, so nothing waits. Use `for...of` (one at a time) or `Promise.all` with `map` (all at once).
- **Accidental sequential requests.** Two independent `await`s in a row are twice as slow as they need to be. Use `Promise.all`.
- **Forgetting to reset loading.** Put `setLoading(false)` in `finally`, not only in the success path, or the spinner spins forever after an error.
- **Tip:** keep network code in its own module (`src/api/...`) and keep components focused on state and UI. You'll be able to change the API without touching your screens.

## Exercises

1. **Promise to async:** in a new file `04-practice.js`, rewrite this chain with `async/await` and `try/catch`, then call it with a valid and an invalid id:
   ```js
   getUser(2).then((u) => getPosts(u.id)).then((p) => console.log(p.length)).catch((e) => console.log(e.message));
   ```
2. **Faster dashboard:** write `async function loadDashboard()` that loads users 1, 2 and 3 **and** the posts of user 1 at the same time with a single `Promise.all`, and logs how long it took with `console.time`. Then change it to `Promise.allSettled` and include user `404` to see a mixed result.
3. **Retry and timeout in the app:** add a `withTimeout(promise, ms)` helper to `src/api/users.js` and use it so `fetchUsers` fails after 5 seconds. Then add a `retry(fn, times)` helper that calls an async function again (up to `times` attempts, with `await wait(500)` between them) if it throws, and show "Attempt 2 of 3..." on screen while retrying.

**Tomorrow (Day 8):** React basics: components and JSX rules.
