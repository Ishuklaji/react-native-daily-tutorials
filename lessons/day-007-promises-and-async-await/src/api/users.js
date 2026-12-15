// Day 7: all the "talk to the internet" code lives in this module (Day 6!).
// Components import these functions and never call fetch() directly.

// JSONPlaceholder is a free, public fake REST API made for tutorials.
const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// fetch() returns a promise of a Response. Reading the body (.json())
// returns ANOTHER promise, so there are two awaits.
export async function fetchUsers() {
  const response = await fetch(`${BASE_URL}/users`);

  // fetch only rejects on network failure. A 404 or 500 still "succeeds",
  // so always check response.ok yourself.
  if (!response.ok) {
    throw new Error(`Server responded with ${response.status}`);
  }

  const users = await response.json();
  // Keep only what the screen needs (Day 4 destructuring + Day 5 map).
  return users.map(({ id, name, email, address }) => ({
    id,
    name,
    email,
    city: address.city,
  }));
}

// Loads a user's post count and todo count IN PARALLEL with Promise.all.
export async function fetchUserStats(userId) {
  const [posts, todos] = await Promise.all([
    fetch(`${BASE_URL}/posts?userId=${userId}`).then((r) => r.json()),
    fetch(`${BASE_URL}/todos?userId=${userId}`).then((r) => r.json()),
  ]);
  return {
    posts: posts.length,
    todosDone: todos.filter((t) => t.completed).length,
    todosTotal: todos.length,
  };
}

// Always fails after a short delay, so you can see the error state on screen.
export async function fetchUsersBroken() {
  await wait(800);
  throw new Error('Simulated network error: are you offline?');
}
