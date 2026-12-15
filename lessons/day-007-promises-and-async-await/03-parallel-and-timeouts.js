// Day 7, part 3: running promises in parallel, races and timeouts
// Run with:  node 03-parallel-and-timeouts.js

import { getUser, slowWeather, wait } from './utils/fakeApi.js';

// A timeout helper: rejects if `promise` takes longer than `ms`.
// Promise.race settles as soon as the FIRST promise settles.
function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error(`Timed out after ${ms} ms`)), ms)
  );
  return Promise.race([promise, timeout]);
}

async function main() {
  // ---------------------------------------------------------------
  // 1. Sequential vs parallel
  // ---------------------------------------------------------------
  console.time('sequential');
  const a = await getUser(1);
  const b = await getUser(2);
  const c = await getUser(3);
  console.timeEnd('sequential'); // ~900 ms: each waited for the previous one
  console.log('  ', [a, b, c].map((u) => u.name));

  console.time('parallel (Promise.all)');
  // Start all three at once, then wait for ALL of them.
  // Result order matches the input order, not finishing order.
  const users = await Promise.all([getUser(1), getUser(2), getUser(3)]);
  console.timeEnd('parallel (Promise.all)'); // ~300 ms
  console.log('  ', users.map((u) => u.name));

  // map + Promise.all is the everyday pattern (Day 5 map meets Day 7):
  const ids = [3, 1];
  const fromMap = await Promise.all(ids.map((id) => getUser(id)));
  console.log('map + Promise.all:', fromMap.map((u) => u.name));

  // ---------------------------------------------------------------
  // 2. Promise.all fails fast: ONE rejection rejects the whole thing
  // ---------------------------------------------------------------
  try {
    await Promise.all([getUser(1), getUser(404), getUser(2)]);
  } catch (error) {
    console.log('Promise.all rejected:', error.message);
  }

  // ---------------------------------------------------------------
  // 3. Promise.allSettled: wait for everything, never rejects
  // ---------------------------------------------------------------
  const results = await Promise.allSettled([getUser(1), getUser(404)]);
  results.forEach((r) =>
    console.log(
      'allSettled:',
      r.status,
      r.status === 'fulfilled' ? r.value.name : r.reason.message
    )
  );

  // ---------------------------------------------------------------
  // 4. Promise.race and Promise.any: first one wins
  // ---------------------------------------------------------------
  const fastest = await Promise.race(
    ['Paris', 'Tokyo', 'Lima'].map((city) => slowWeather(city))
  );
  console.log(`race winner: ${fastest.city} in ${fastest.tookMs} ms`);

  // any = first to FULFILL (ignores rejections unless all reject)
  const firstOk = await Promise.any([getUser(404), getUser(2)]);
  console.log('any: first success was', firstOk.name);

  // ---------------------------------------------------------------
  // 5. Timeouts
  // ---------------------------------------------------------------
  try {
    const user = await withTimeout(getUser(1), 1000);
    console.log('withTimeout(1000) ok:', user.name);
    await withTimeout(wait(500), 100);
  } catch (error) {
    console.log('withTimeout(100):', error.message);
  }
}

main();
