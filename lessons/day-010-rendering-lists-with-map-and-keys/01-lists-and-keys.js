// Day 10: Rendering lists with map and keys, in plain JavaScript.
// Run with: node 01-lists-and-keys.js
//
// On Day 5 you used .map() to turn one array into another. Rendering a list
// in React is exactly that: map an array of DATA into an array of ELEMENTS.
// On Day 9 you saw that React renders an array child item by item.
// Put the two together and you have list rendering. This file shows the
// idea without React, and then shows WHY React asks for a `key`.

// ---------------------------------------------------------------------------
// 1. Data in, "elements" out
// ---------------------------------------------------------------------------
const fruits = [
  { id: 'f1', name: 'Apple', emoji: '🍎', price: 0.5 },
  { id: 'f2', name: 'Banana', emoji: '🍌', price: 0.25 },
  { id: 'f3', name: 'Cherry', emoji: '🍒', price: 3 },
  { id: 'f4', name: 'Mango', emoji: '🥭', price: 1.5 },
];

// A pretend element. In a real app this would be <Text key={...}>...</Text>.
function Row(fruit) {
  return { type: 'Text', key: fruit.id, text: `${fruit.emoji} ${fruit.name} ($${fruit.price})` };
}

const rows = fruits.map((fruit) => Row(fruit));
console.log('1. map turns data into elements:');
rows.forEach((row) => console.log(`   key=${row.key}  ${row.text}`));

// ---------------------------------------------------------------------------
// 2. filter and sort BEFORE map
// ---------------------------------------------------------------------------
// Chain array methods (Day 5). Note the copy with [...] before sort:
// sort() changes the array in place, and you must never change your
// original data (or React state) directly.
const cheapSorted = [...fruits]
  .filter((fruit) => fruit.price < 2)
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((fruit) => Row(fruit).text);
console.log('\n2. filter -> sort -> map:', cheapSorted);
console.log('   original order is untouched:', fruits.map((f) => f.name).join(', '));

// ---------------------------------------------------------------------------
// 3. Empty lists
// ---------------------------------------------------------------------------
const nothing = [].map((fruit) => Row(fruit));
console.log('\n3. mapping an empty array gives an empty array:', nothing);
console.log('   React renders [] as nothing, so show a message yourself:');
const expensive = fruits.filter((fruit) => fruit.price > 10);
console.log('  ', expensive.length > 0 ? expensive.map((f) => f.name) : 'No fruits over $10 😢');

// ---------------------------------------------------------------------------
// 4. Why keys? A tiny simulation of how React reuses rows.
// ---------------------------------------------------------------------------
// Imagine each row on screen has some "memory" that is NOT in your data:
// text typed into an input, a checkbox, a scroll position, an animation.
// When the list changes, React must decide which old row becomes which new
// row. It matches them by KEY. Same key = same row = the memory stays.

function updateScreen(oldRows, newItems, getKey) {
  // Remember each old row's memory by its key
  const memoryByKey = new Map(oldRows.map((row) => [row.key, row.memory]));
  return newItems.map((item, index) => {
    const key = getKey(item, index);
    return { key, label: item.name, memory: memoryByKey.get(key) ?? '' };
  });
}

function show(title, screenRows) {
  console.log(title);
  screenRows.forEach((row) => {
    console.log(`   [key=${row.key}] ${row.label.padEnd(8)} note: "${row.memory}"`);
  });
}

const before = [
  { id: 'a', name: 'Alice' },
  { id: 'b', name: 'Bob' },
];
// The user types a note into Alice's row and another into Bob's row.
const typedNotes = { Alice: 'call Monday', Bob: 'owes me $5' };

// Now a new contact is added at the TOP of the list.
const after = [{ id: 'c', name: 'Carol' }, ...before];

for (const [label, getKey] of [
  ['index as key ❌', (item, index) => index],
  ['id as key ✅', (item) => item.id],
]) {
  const oldScreen = before.map((item, index) => ({
    key: getKey(item, index),
    label: item.name,
    memory: typedNotes[item.name],
  }));
  console.log(`\n4. Using ${label}`);
  show('   before:', oldScreen);
  show('   after adding Carol at the top:', updateScreen(oldScreen, after, getKey));
}
// With index keys, Carol gets key 0, which used to be Alice's, so Carol
// "inherits" Alice's note and every note shifts down one row. With ids, each
// note follows its person. That's the whole reason keys exist.

// ---------------------------------------------------------------------------
// 5. Keys must be unique among siblings
// ---------------------------------------------------------------------------
function findDuplicateKeys(keys) {
  return keys.filter((key, index) => keys.indexOf(key) !== index);
}
const badKeys = ['Apple', 'Banana', 'Apple']; // a cart where names are used as keys
console.log('\n5. duplicate keys when using the name:', findDuplicateKeys(badKeys));
console.log('   duplicate keys when using ids:', findDuplicateKeys(fruits.map((f) => f.id)));

// ---------------------------------------------------------------------------
// 6. Make ids when the data is created, never while rendering
// ---------------------------------------------------------------------------
let nextId = 1;
function createTodo(text) {
  // The id is made ONCE, when the item is born, and then stays the same.
  return { id: `todo-${nextId++}`, text };
}
const todos = [createTodo('Learn map'), createTodo('Learn keys')];
console.log('\n6. ids created with the data:', todos);
// ❌ key={Math.random()} would give every row a NEW key on every render,
//    so React would throw away and rebuild every row each time.
