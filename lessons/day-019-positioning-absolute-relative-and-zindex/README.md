# Day 19: Positioning: absolute, relative and zIndex

So far (Days 16–18) Flexbox decided where every child goes. Today you learn how to **take a child out of the flow** and place it exactly where you want, for example a notification badge on an icon, or overlapping cards.

## How to run today's examples

Copy [`App.js`](App.js) and the [`src/`](src) folder into your Expo playground app and run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. position: 'relative' (the default)
Every view is `relative` by default. Offsets (`top`, `left`, `right`, `bottom`) **nudge** it from its normal place, but its original space stays reserved, so siblings don't move.

### 2. position: 'absolute'
An absolute child is removed from the Flexbox flow. It no longer takes up space, and `top/right/bottom/left` are measured from its **parent's** edges. (In React Native the parent is always the reference, there is no "nearest positioned ancestor" search like on the web.)

### 3. absoluteFill
`StyleSheet.absoluteFill` is shorthand for `position: 'absolute'` plus `top/left/right/bottom: 0`. Perfect for overlays and background images.

### 4. zIndex
Siblings paint in order, so later ones appear on top. `zIndex` overrides this: a higher number is drawn in front. It only compares siblings within the same parent.

## Code walkthrough

```
App.js                           header + ScrollView
src/components/BadgeDemo.js      absolute badge on an icon, relative offsets
src/components/ZIndexDemo.js     overlapping squares; tap to bring one forward
```

- **`BadgeDemo`**: the badge uses `top: -6, right: -6` to poke out of the icon's corner. Negative values are allowed.
- **`ZIndexDemo`**: state stores which square is in front; that square gets `zIndex: 10`, the others `1`.

## Common mistakes and tips

- **Absolute child with no size:** without `width/height` or both opposite offsets, it may collapse to nothing.
- **Expecting siblings to move around an absolute child:** it takes no space.
- **zIndex across parents:** it only works among siblings.
- **Overusing absolute:** prefer Flexbox for normal layout, use absolute for overlays and badges.

## Exercises

1. **Avatar status dot:** put a green dot at the bottom-right of a circular avatar.
2. **Overlay:** show a semi-transparent dark layer over a card with `StyleSheet.absoluteFill` and centered text.
3. **Card stack:** stack 4 cards with a small `top` offset each and let a tap bring one to the front.

**Tomorrow (Day 20):** Borders, shadows and elevation
