# Day 17: Flexbox: justifyContent and alignItems

On Day 16 you learned `flexDirection` and `flex`. Today you learn to **align** children along the main axis and the cross axis.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. justifyContent = main axis
It positions children along the `flexDirection` axis (vertical in a column, horizontal in a row):
- `flex-start` (default), `center`, `flex-end`
- `space-between`: first and last touch the edges, equal gaps between
- `space-around`: equal space around each child (half-size at the edges)
- `space-evenly`: all gaps, including the edges, are equal

### 2. alignItems = cross axis
It positions children on the other axis:
- `stretch` (default): children fill the cross axis, **if** they have no fixed size on it
- `flex-start`, `center`, `flex-end`
- `baseline`: aligns text baselines

### 3. Centering
`justifyContent: 'center'` plus `alignItems: 'center'` centers a child on both axes, whatever the direction.

### 4. Axes swap with direction
In a `row`, `justifyContent` is horizontal and `alignItems` vertical. In a `column` it is the opposite.

## Code walkthrough

```
App.js                                   header + ScrollView
src/components/AlignmentPlayground.js    chips to try every combination live
src/components/CenterDemo.js             centering and a space-between toolbar
```

- **`AlignmentPlayground`** stores three values in state and applies them to the container style. A reusable `Picker` renders the options as chips.
- With `stretch`, the playground drops the fixed cross-axis size so the stretch is visible.
- **`CenterDemo`** shows two patterns you will use constantly.

## Common mistakes and tips

- **Mixing up the axes:** remember justify = main axis, align = cross axis.
- **`stretch` not working:** a fixed `width`/`height` on the cross axis disables it.
- **Container too small:** alignment only has an effect if the container has extra space; give it a height or `flex: 1`.
- **Using margins to center:** prefer `justifyContent`/`alignItems`.

## Exercises

1. **Centered card:** center a `Text` inside a 200x200 `View` on both axes.
2. **Nav bar:** make a bottom bar with four icons (use text) spread with `space-around`.
3. **Compare:** render `space-between`, `space-around` and `space-evenly` with 3 items each and describe the differences.

**Tomorrow (Day 18):** Flexbox: flexWrap, alignSelf and gap
