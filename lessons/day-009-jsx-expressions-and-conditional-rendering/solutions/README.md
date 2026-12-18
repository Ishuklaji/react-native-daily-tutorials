# Day 9: Exercise solutions

Try the exercises on your own first, then compare.

| Exercise | File |
|---|---|
| 1. Battery indicator | [src/components/BatteryCard.js](src/components/BatteryCard.js) |
| 2. Trigger the bug | Explained below |
| 3. Order status | [src/components/OrderStatus.js](src/components/OrderStatus.js) |

To try them, copy the files into your playground's `src/components/`, then render them in `App.js`:

```js
import BatteryCard from './src/components/BatteryCard';
import OrderStatus from './src/components/OrderStatus';

// inside the <ScrollView>:
<BatteryCard />
<OrderStatus />
```

## Exercise 2: why `unreadCount &&` crashes

`a && b` returns `a` itself when `a` is falsy. With `unreadCount` at `0`, the whole expression becomes the number `0`, and React Native tries to render that `0` directly inside a `<View>`. Text must always be inside `<Text>`, so you get *"Text strings must be rendered within a &lt;Text&gt; component"*.

With 1 message, `unreadCount` is truthy, so `&&` moves on and returns the badge: it works. "Read all" sets it back to `0` and the crash returns.

**Fix:** make the left side a real boolean:

```js
{isLoggedIn && unreadCount > 0 && ( ... )}
// or
{isLoggedIn && Boolean(unreadCount) && ( ... )}
// or
{isLoggedIn && !!unreadCount && ( ... )}
```

**One sentence:** `&&` returns its falsy left side, and `0` is a value React Native tries to render as text outside `<Text>`, while `false` renders nothing.

## Exercise 3: about `return null`

Once the order is cancelled, `OrderStatus` returns `null` and disappears, taking the "Next status" button with it, so there is no way back. Returning `null` is great for things like a banner that only exists on sale days. For an order, showing "This order was cancelled" with a way to reorder is a better experience.
