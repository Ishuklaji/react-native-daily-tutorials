// Day 7: a tiny fake "server" so the examples work offline and predictably.
// Each function returns a PROMISE that settles after a delay, just like a
// real network request would.

// Resolve after `ms` milliseconds. The classic helper you'll write a lot.
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const USERS = [
  { id: 1, name: 'Ada', city: 'London' },
  { id: 2, name: 'Linus', city: 'Helsinki' },
  { id: 3, name: 'Grace', city: 'New York' },
];

const POSTS = {
  1: ['Notes on engines', 'First program'],
  2: ['Hello kernel'],
  3: ['Debugging moths', 'COBOL tips', 'Nanoseconds'],
};

// Resolves with a user, or REJECTS with an Error if the id is unknown.
export function getUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = USERS.find((u) => u.id === id);
      if (user) {
        resolve(user); // success: the promise is "fulfilled" with `user`
      } else {
        reject(new Error(`User ${id} not found`)); // failure: "rejected"
      }
    }, 300);
  });
}

// An async function ALWAYS returns a promise. `return` = resolve, `throw` = reject.
export async function getPosts(userId) {
  await wait(200);
  if (!POSTS[userId]) throw new Error(`No posts for user ${userId}`);
  return POSTS[userId];
}

// Takes a random amount of time (100-600 ms). Handy for Promise.race demos.
export async function slowWeather(city) {
  const ms = 100 + Math.floor(Math.random() * 500);
  await wait(ms);
  return { city, tempC: 10 + (city.length % 15), tookMs: ms };
}
