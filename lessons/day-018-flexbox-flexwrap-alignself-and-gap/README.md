# Day 18: Flexbox: flexWrap, alignSelf and gap

On Day 17 you aligned children with `justifyContent` and `alignItems`. Today you learn three more tools: letting children **wrap** onto new lines, overriding alignment for **one child**, and spacing items with **gap**.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. flexWrap
By default (`nowrap`) children are squeezed onto one line, and may overflow. With `flexWrap: 'wrap'` children that don't fit move to the next line (next column in a `column` container). Great for tag lists and grids.

### 2. alignSelf
`alignSelf` is set on a **child** and overrides the parent's `alignItems` for that child only. Values: `auto` (use the parent's), `flex-start`, `center`, `flex-end`, `stretch`, `baseline`.

### 3. gap, rowGap and columnGap
`gap` puts space **between** children without margins on the edges. `rowGap` and `columnGap` set each direction separately. It works with wrapping too.

### 4. alignContent
When items wrap into several lines, `alignContent` positions the *lines* as a group on the cross axis (it needs extra cross-axis space).

## Code walkthrough

```
App.js                              header + ScrollView
src/components/WrapDemo.js          tag chips with toggleable flexWrap and gap
src/components/AlignSelfDemo.js     five boxes, each with a different alignSelf
```

- **`WrapDemo`** keeps `wrap` and `gap` in state and merges them into the row's style. Tap the buttons to see the chips reflow.
- **`AlignSelfDemo`** has a parent with `alignItems: 'flex-start'`; each child overrides it with `alignSelf`.

## Common mistakes and tips

- **Forgetting `flexWrap`:** items overflow or shrink instead of wrapping.
- **`stretch` with a fixed size:** a fixed cross-axis size disables it.
- **Margins instead of gap:** margins add space at the edges too; `gap` doesn't.
- **`alignContent` does nothing:** it only matters with multiple lines and spare space.

## Exercises

1. **Tag cloud:** render 20 words of different lengths with `flexWrap` and `gap: 6`.
2. **Photo grid:** make a 3-column grid of squares using `flexWrap` and percentage widths (e.g. `31%`).
3. **Chat bubbles:** in a column container, align "mine" bubbles right and "theirs" left using only `alignSelf`.

**Tomorrow (Day 19):** Positioning: absolute, relative and zIndex
