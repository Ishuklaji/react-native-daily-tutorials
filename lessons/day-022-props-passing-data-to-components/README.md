# Day 22: Props: passing data to components

On Day 21 you styled text. Until now most components have been fixed. Today you make them reusable with **props**.

## How to run today's examples

Follow [`SETUP.md`](SETUP.md), copy [`App.js`](App.js) and [`src/`](src) into your Expo playground app and run `npx expo start`.

## Key concepts

### 1. What are props?
Props (short for properties) are inputs to a component, like arguments to a function. You pass them as attributes: `<Badge label="Hi" />`.

### 2. Receiving props
A component receives one object. Destructure it in the parameters: `function Badge({ label, color })`.

### 3. Any type of value
Strings use quotes (`name="Ada"`). Everything else goes in braces: `age={36}`, `isOnline={true}`, `style={{...}}`, even functions. A bare `isOnline` means `true`.

### 4. Default values
`{ role = 'Member' }` is used when the parent passes nothing (or `undefined`).

### 5. Props are read-only
A component must never change its own props. Data that changes belongs in state (Day 12 onward).

## Code walkthrough

```
App.js                           renders three ProfileCards and three Badges
src/components/ProfileCard.js    name, role, age, isOnline props
src/components/Badge.js          label and color props (with default color)
```

- **`App`** reuses `ProfileCard` with different data; the third card relies on defaults.
- **`ProfileCard`** computes the badge label and color from `isOnline` and passes them on to `Badge`.
- **`Badge`** merges a style array with a dynamic `backgroundColor` from its `color` prop.

## Common mistakes and tips

- **Writing `age="36"`:** this passes a string; use `age={36}` for numbers.
- **Mutating props:** `props.name = 'x'` is forbidden; use state instead.
- **Forgetting braces when destructuring:** `function Badge(label)` gives you the whole props object.
- **Misspelled prop names:** they silently become `undefined`; check spelling on both sides.

## Exercises

1. **Button component:** create `AppButton` with `title` and `color` props (default color) and render three variants.
2. **Product card:** build `ProductCard` with `name`, `price`, `inStock` props and show "Sold out" when `inStock` is false.
3. **Props chain:** make `Avatar` (initials + color) and use it inside `ProfileCard` by passing props down.

**Tomorrow (Day 23):** The children prop and composition
