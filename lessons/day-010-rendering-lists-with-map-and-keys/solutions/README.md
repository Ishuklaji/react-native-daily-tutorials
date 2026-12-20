# Day 10: Exercise solutions

Try the exercises on your own first, then compare.

| Exercise | File |
|---|---|
| 1. Shopping list | [src/components/ShoppingList.js](src/components/ShoppingList.js) |
| 2. Break it on purpose | Explained below |
| 3. Leaderboard | [src/components/Leaderboard.js](src/components/Leaderboard.js) |

To try them, copy the files into your playground's `src/components/` and render them inside the `<ScrollView>` in `App.js`:

```js
import ShoppingList from './src/components/ShoppingList';
import Leaderboard from './src/components/Leaderboard';

<ShoppingList />
<Leaderboard />
```

## Exercise 2: what goes wrong with `key={contact.city}`

Ada and Alan both live in **London**, so two rows get the same key. React warns: *"Encountered two children with the same key, `London`"*. Keys must be **unique among siblings**: with duplicates, React can't tell the rows apart, and when the list changes it may reuse the wrong row or drop one.

With **no key at all**, you get *"Each child in a list should have a unique "key" prop"*. React falls back to the index, which breaks as soon as items are added at the top, removed or sorted (try "+ Add" and "Sort A–Z" with the `KeyBugDemo`).

**Rule of thumb:** use an id that is stable (never changes) and unique. Put `key={contact.id}` back.

## Exercise 3: why sort a copy

`players.sort(...)` would reorder the state array itself. React wouldn't see a new array, and you'd be changing state behind its back. `[...players].sort(...)` sorts a copy and leaves state alone.
