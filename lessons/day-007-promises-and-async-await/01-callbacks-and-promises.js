// Day 7, part 1: from callbacks to promises
// Run with:  node 01-callbacks-and-promises.js

import { getUser, getPosts, wait } from './utils/fakeApi.js';

// ---------------------------------------------------------------
// 1. JavaScript does NOT wait. setTimeout schedules work for later.
// ---------------------------------------------------------------
console.log('A: start');
setTimeout(() => console.log('C: timer finished (runs last)'), 0);
console.log('B: end of synchronous code');
// Output order: A, B, ... C. Even a 0 ms timer runs after the current code.

// ---------------------------------------------------------------
// 2. The old way: callbacks. Nesting gets ugly fast ("callback hell").
// ---------------------------------------------------------------
function getUserCallback(id, callback) {
  setTimeout(() => callback(null, { id, name: 'Callback Carl' }), 100);
}
getUserCallback(99, (error, user) => {
  if (error) return console.log('Error:', error);
  console.log('Callback style got:', user.name);
  // ...and if we needed more data, we'd nest another callback in here,
  // then another inside that one...
});

// ---------------------------------------------------------------
// 3. A promise is an object representing a value that arrives LATER.
//    States: pending -> fulfilled (with a value) OR rejected (with an error).
// ---------------------------------------------------------------
const userPromise = getUser(1);
console.log('Right away the promise is:', userPromise); // Promise { <pending> }

// .then(fn) runs fn with the value once it's fulfilled.
userPromise.then((user) => console.log('then() got user:', user.name));

// ---------------------------------------------------------------
// 4. Chaining: return a promise from .then() and the next .then() waits for it.
//    .catch() handles an error from ANY step above it. .finally() always runs.
// ---------------------------------------------------------------
getUser(3)
  .then((user) => {
    console.log(`Chain: loaded ${user.name}, now loading posts...`);
    return getPosts(user.id); // returning a promise -> the chain waits
  })
  .then((posts) => console.log('Chain: posts =', posts))
  .catch((error) => console.log('Chain failed:', error.message))
  .finally(() => console.log('Chain: finally (hide the loading spinner here)'));

// A rejected promise: the .then() step is skipped and .catch() runs.
getUser(42)
  .then((user) => console.log('never printed', user))
  .catch((error) => console.log('Caught:', error.message)); // User 42 not found

// ---------------------------------------------------------------
// 5. Making your own promise with `new Promise((resolve, reject) => ...)`
// ---------------------------------------------------------------
function coinFlip() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() < 0.5 ? resolve('heads') : reject(new Error('tails'));
    }, 50);
  });
}
coinFlip()
  .then((side) => console.log('Coin flip won:', side))
  .catch((error) => console.log('Coin flip lost:', error.message));

// Promise.resolve / Promise.reject create already-settled promises.
Promise.resolve(42).then((n) => console.log('Promise.resolve gave', n));

// wait() from fakeApi is a promise-based setTimeout:
wait(700).then(() => console.log('--- part 1 done after 700 ms ---'));
