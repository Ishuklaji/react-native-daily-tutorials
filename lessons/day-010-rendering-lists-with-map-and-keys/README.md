# Day 10: Rendering lists with map and keys

Yesterday (Day 9) you learned that JSX braces `{ }` accept any **expression**, and that an **array** inside braces is rendered item by item. Back on Day 5 you learned that `.map()` turns one array into another. Put those two facts together and you have one of the most common things in any app: **rendering a list**.

Contacts, messages, products, settings rows, search results: they all start as an array of data and end up as a column of rows on screen. Today you'll learn how to do that, and why React keeps asking you for a mysterious `key` prop.

## How to run today's examples

One plain JavaScript file you run with Node, plus an Expo app.

```bash
cd lessons/day-010-rendering-lists-with-map-and-keys
node 01-lists-and-keys.js
```

For the app, copy [`App.js`](App.js) **and the [`src/`](src) folder** into your playground app, then run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. Data in, elements out

A list on screen is just `.map()` from an array of **data** to an array of **elements**:

```js
const fruits = [
  { id: 'f1', name: 'Apple' },
  { id: 'f2', name: 'Banana' },
];

<View>
  {fruits.map((fruit) => (
    <Text key={fruit.id}>{fruit.name}</Text>
  ))}
</View>
```

`fruits.map(...)` produces `[<Text>Apple</Text>, <Text>Banana</Text>]`, and React shows each element in turn. Notice:

- The arrow function uses `( )` around the JSX, so it **returns** it. If you use `{ }` for the arrow body, you must write `return` yourself (concept 6).
- Each element gets a `key`. More on that in a moment.

You can also call a helper that returns JSX, which keeps long rows tidy:

```js
function renderContact(contact) {
  return (
    <View key={contact.id}>...</View>
  );
}

{contacts.map(renderContact)}
```

On Day 22 you'll turn helpers like this into real components that receive data through props.

### 2. Prepare the data first, then map

Filtering and sorting are ordinary array work, so do them **before the `return`** (the same "think first, show later" rule as Day 9):

```js
let visible = onlyFavorites ? contacts.filter((c) => c.favorite) : contacts;
if (sortAZ) {
  visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
}

return <View>{visible.map(renderContact)}</View>;
```

`filter` and `map` always return **new** arrays. `sort` and `reverse` **change the array they're called on**, so copy first with `[...array]`. Changing data that React is holding (especially state) directly leads to screens that don't update; you'll see why on Day 32.

### 3. Empty lists

`[].map(...)` gives `[]`, which renders **nothing**. A blank space confuses users, so show a message with the tools from Day 9:

```js
{visible.length > 0 ? (
  visible.map(renderContact)
) : (
  <Text>No favorites yet.</Text>
)}
```

Remember the `0 &&` bug: write `visible.length > 0 &&`, never `visible.length &&`.

### 4. What is a key, and why does React need it?

When your list changes (an item is added, removed or moved), React has to work out **which old row is which new row**, so it can update the screen without rebuilding everything. It does that by comparing **keys**.

That matters because rows often hold things that are **not in your data**: text typed into an input, a toggle, a scroll position, an animation. Same key means "this is the same row", so React keeps that row and everything inside it.

Run [`01-lists-and-keys.js`](01-lists-and-keys.js) and look at part 4. It simulates two people with typed notes, then adds a third person at the top:

```
Using index as key ❌
   [key=0] Carol    note: "call Monday"   ← Alice's note!
   [key=1] Alice    note: "owes me $5"    ← Bob's note!
   [key=2] Bob      note: ""

Using id as key ✅
   [key=c] Carol    note: ""
   [key=a] Alice    note: "call Monday"
   [key=b] Bob      note: "owes me $5"
```

Then see it for real in the app's **The index-key bug** card ([`KeyBugDemo.js`](src/components/KeyBugDemo.js)).

### 5. Choosing a good key

A key must be:

- **Unique among its siblings.** Two items in the same list can't share a key. (Items in *different* lists can.)
- **Stable.** The same item gets the same key on every render.

| Key | Good? |
|---|---|
| An `id` from your data or a database | ✅ Best choice |
| A value that's naturally unique, like a city name in a list of unique cities | ✅ Fine |
| The array **index** | ⚠️ Only if the list never reorders, filters, or has items added/removed anywhere but the end, and rows hold no inner state |
| A name that might repeat (`'Apple'` twice in a cart) | ❌ Duplicate keys |
| `Math.random()` or `Date.now()` inside the render | ❌ A new key every render, so React rebuilds every row every time |

If your data has no ids, **create them once, when the data is created**, not while rendering. That's what `createContact()` in [`src/data/contacts.js`](src/data/contacts.js) does with a counter.

Keys are for React only: they don't show up on screen, and your row can't read its own `key`. If a row needs the id, use the id itself.

### 6. Where the key goes

The key goes on the **outermost element you return from `map`**:

```js
// ✅ on the outer View
{contacts.map((c) => (
  <View key={c.id}>
    <Text>{c.name}</Text>
  </View>
))}

// ❌ on the inner Text: React still warns
{contacts.map((c) => (
  <View>
    <Text key={c.id}>{c.name}</Text>
  </View>
))}

// ❌ curly braces without return: map gives [undefined, undefined, ...] and nothing shows
{contacts.map((c) => {
  <Text key={c.id}>{c.name}</Text>;
})}
```

### 7. Nested lists and Fragments

A list of groups, each with its own list, is just a `map` inside a `map`. When each group needs to return **two siblings** (a heading and its rows) without an extra wrapper, use a Fragment. The short `<>...</>` form can't take a key, so use the long form:

```js
import { Fragment } from 'react';

{entries.map(([city, people]) => (
  <Fragment key={city}>
    <Text>{city}</Text>
    {people.map((p) => <Text key={p.id}>{p.name}</Text>)}
  </Fragment>
))}
```

See [`GroupedContacts.js`](src/components/GroupedContacts.js), which also uses `reduce` (Day 5) to group contacts by city.

### 8. map is for short lists

`map` inside a `ScrollView` renders **every** item at once. That's fine for tens of items. For hundreds or thousands (a chat, a feed), React Native has `FlatList`, which only renders what's on screen. You'll meet it on Day 45, and it uses the same idea of keys (`keyExtractor`).

## Code walkthrough

- [`01-lists-and-keys.js`](01-lists-and-keys.js): data → elements with `map`, filter/sort before map, empty lists, a simulation of how keys keep row "memory", duplicate keys, and creating ids with the data.
- The Expo app:
  ```
  App.js                               contacts list: map, filter, sort, add, empty state, cities chips
  src/data/contacts.js                 the data, each item with an id, plus createContact()
  src/components/GroupedContacts.js    nested map, Fragment with key, grouping with reduce
  src/components/KeyBugDemo.js         see the index-key bug with real TextInputs
  ```
  - **`App.js`** keeps the contacts in state. **+ Add** creates a contact with a fresh id and puts it first using spread: `[createContact(), ...contacts]`.
  - `visible` is worked out before the `return`: filtered with `filter`, then copied and sorted. `contacts` itself is never changed by the filter or sort.
  - `{visible.length > 0 ? visible.map(renderContact) : <Text>...</Text>}` handles the empty case. Tap **Only ⭐** then add contacts: new ones aren't favorites, so they don't appear.
  - The **Cities** card builds a list of unique cities with `new Set(...)` and uses each city string as its key.
  - **`GroupedContacts.js`** groups the starting contacts with `reduce`, turns the object into pairs with `Object.entries`, then maps groups and, inside each, maps people.
  - **`KeyBugDemo.js`** has a switch to flip between index keys and id keys. Type notes, tap **Add to top**, and watch the notes stay put (index keys) or follow their items (id keys). Flipping the switch changes every key, so React rebuilds the rows and clears the notes; that's keys at work too. **Reset** uses the same trick on purpose: changing the `key` of a wrapper `View` forces React to start that part fresh.

## Common mistakes and tips

- **"Each child in a list should have a unique 'key' prop."** You forgot the key, or put it on an inner element instead of the outermost one returned from `map`. Open the warning in Expo: it names the component.
- **"Encountered two children with the same key."** Your keys aren't unique. Usually a name or title that repeats. Use an id.
- **Nothing shows up.** Your arrow function has `{ }` but no `return`. Use `( )` or add `return`.
- **Rows show the wrong text/state after adding, removing or sorting.** Index keys. Switch to ids.
- **The original list got sorted too.** You called `.sort()` on the original array. Copy first: `[...items].sort(...)`.
- **Making ids inside `map`** (`key={Math.random()}`, `key={Date.now()}`): every render looks like a brand-new list, rows lose their state, and it's slow. Create ids when the data is created.
- **Tip:** read the list JSX aloud: "for each contact, show a row with key contact.id". If you can't say which property is the key, the data probably needs an id.
- **Tip:** `map` gives you the index as a second argument: `items.map((item, index) => ...)`. It's handy for showing numbers like `#1, #2`, just don't use it as the key unless the list is fixed.

## Exercises

1. **Shopping list:** create `src/components/ShoppingList.js` with an array of at least five items, each with `id`, `name`, `quantity` and `bought` (true/false). Render each item as a row showing `name × quantity`, with a strikethrough style (`textDecorationLine: 'line-through'`) when `bought` is true. Underneath, show "3 of 5 bought" using `filter(...).length`, and "All done 🎉" only when everything is bought.
2. **Break it on purpose:** in `App.js`, change `key={contact.id}` in `renderContact` to `key={contact.city}`. Read the warning Expo shows and explain why (hint: look at Ada and Alan). Then remove the key entirely and read that warning too. Put `contact.id` back.
3. **Leaderboard:** make a `Leaderboard` component with a list of players and scores in state. Show them sorted from highest to lowest score (without changing the state array), with 🥇🥈🥉 next to the top three using the `index` from `map` and a lookup array. Add a button that gives a random player +10 points (create a new array with `map`, changing just that player) and watch them move up. Use ids as keys so rows move with their players.

**Tomorrow (Day 11):** Core components: View and Text.
