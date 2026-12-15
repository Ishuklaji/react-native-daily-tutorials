// Day 7, part 2: async / await
// Run with:  node 02-async-await.js
//
// async/await is a nicer SYNTAX for promises. Same promises underneath,
// but the code reads top-to-bottom like normal synchronous code.

import { getUser, getPosts, wait } from './utils/fakeApi.js';

// ---------------------------------------------------------------
// 1. The same chain as part 1, written with async/await
// ---------------------------------------------------------------
async function showUserWithPosts(id) {
  try {
    const user = await getUser(id); // pause THIS function until resolved
    const posts = await getPosts(user.id);
    console.log(`${user.name} (${user.city}) wrote:`, posts);
  } catch (error) {
    // A rejected promise makes `await` THROW, so try/catch handles it.
    console.log(`Could not load user ${id}:`, error.message);
  } finally {
    console.log(`(finished loading user ${id})`);
  }
}

// ---------------------------------------------------------------
// 2. An async function always returns a promise
// ---------------------------------------------------------------
async function getAnswer() {
  return 42; // automatically wrapped: Promise.resolve(42)
}

async function main() {
  console.log('getAnswer() returns:', getAnswer()); // Promise { 42 }
  console.log('await getAnswer() is:', await getAnswer()); // 42

  await showUserWithPosts(1);
  await showUserWithPosts(42); // goes into catch

  // ---------------------------------------------------------------
  // 3. Arrow functions can be async too (you'll use this in onPress)
  // ---------------------------------------------------------------
  const loadName = async (id) => (await getUser(id)).name;
  console.log('Arrow async:', await loadName(2)); // Linus

  // ---------------------------------------------------------------
  // 4. Common bug: forgetting `await`
  // ---------------------------------------------------------------
  const oops = getUser(1); // no await!
  console.log('Forgot await, got:', oops); // Promise { <pending> }, not a user
  console.log('oops.name is', oops.name); // undefined

  // ---------------------------------------------------------------
  // 5. await inside loops: for...of waits for each step in order
  // ---------------------------------------------------------------
  console.time('sequential for...of');
  for (const id of [1, 2, 3]) {
    const user = await getUser(id); // ~300 ms each -> ~900 ms total
    console.log('  loaded', user.name);
  }
  console.timeEnd('sequential for...of');

  // .forEach does NOT wait for async callbacks! The log below runs first.
  [1, 2].forEach(async (id) => {
    const user = await getUser(id);
    console.log('  forEach finished', user.name, '(arrives late)');
  });
  console.log('forEach returned immediately (it ignores the promises)');

  await wait(400); // give the forEach callbacks time to finish before exiting
}

// Top-level await also works in ES modules (Node, not inside components),
// but wrapping everything in main() is the habit you'll use in apps.
main();
