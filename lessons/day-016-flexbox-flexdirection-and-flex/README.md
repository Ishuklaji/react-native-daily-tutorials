# Day 16: Flexbox: flexDirection and flex

On Day 15 you learned colors, units and screen size. Today starts **layout**: Flexbox is how React Native places and sizes children inside a `View`.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. Every View is a flex container
Unlike the web, React Native defaults to `display: 'flex'` and **`flexDirection: 'column'`**, so children stack top to bottom.

### 2. flexDirection and the main axis
- `column` (default): top to bottom
- `row`: left to right
- `column-reverse` / `row-reverse`: the same, backwards

The direction defines the **main axis**; the other one is the **cross axis**. (Tomorrow you align along both.)

### 3. flex shares leftover space
`flex: 1` means "take a share of the free space". With siblings `flex: 1` and `flex: 2`, the second gets twice as much. A child with a fixed `width` keeps it, and flexible siblings fill the rest.

### 4. flex: 1 on the root
`flex: 1` on your outer `View` makes it fill the whole screen, which is why `screen: { flex: 1 }` appears in every `App.js`.

## Code walkthrough

```
App.js                              header + ScrollView
src/components/DirectionDemo.js     button cycles through flexDirection values
src/components/FlexDemo.js          flex 1/2/1 and fixed + flexible rows
```

- **`DirectionDemo`** keeps the index in state (`useState`) and applies the chosen direction with an array style.
- **`FlexDemo`** uses `flexDirection: 'row'` with different `flex` values per child.

## Common mistakes and tips

- **Expecting row by default:** React Native stacks vertically; add `flexDirection: 'row'` for side by side.
- **Parent without size:** `flex: 1` children collapse if the parent has no height (give the parent `flex: 1` too).
- **Mixing flex and width:** a fixed size wins over a share of space on that axis.
- **Inside ScrollView:** a flex child does not fill an unbounded scroll direction; give it a fixed height.

## Exercises

1. **Row of three:** put three colored squares in a row, then reverse them.
2. **Holy grail:** make a screen with a header (height 80), a body (`flex: 1`) and a footer (height 60).
3. **Ratios:** build a bar with sections in a 1 : 3 : 2 ratio.

**Tomorrow (Day 17):** Flexbox: justifyContent and alignItems
