# Day 23: The children prop and composition

On Day 22 you passed data into components with props. Today you learn a special prop, **`children`**, which lets a component wrap other content.

## How to run today's examples

Follow [`SETUP.md`](SETUP.md), copy [`App.js`](App.js) and [`src/`](src) into your Expo playground app and run `npx expo start`.

## Key concepts

### 1. What is `children`?
Whatever you put between a component's opening and closing tags is passed as `props.children`: `<Panel>Hello</Panel>` gives `children === 'Hello'`.

### 2. Rendering children
Place `{children}` where the content should appear, just like any other JSX expression.

### 3. Composition over configuration
Instead of many props like `showIcon`, `showTag`, build small components and combine them. The parent decides the content; the wrapper decides the look.

### 4. Children mixed with normal props
`<Panel title="Skills">...</Panel>` uses a normal prop (`title`) and `children` together.

### 5. Nesting
Components with children can contain other components with children, to any depth.

## Code walkthrough

```
App.js                        three Panels: text, tags, nested panels
src/components/Panel.js       card-like wrapper with optional title + children
src/components/Row.js         horizontal layout wrapper with a gap prop
src/components/Tag.js         pill label; its children is the text
```

- **`Panel`** draws a border and padding, then renders `{children}`.
- **`Row`** arranges children with `flexDirection: 'row'` and a `gap` default of 8.
- **`Tag`** shows that even text-only children are useful.
- **`App`** combines them, including a Panel inside a Panel.

## Common mistakes and tips

- **Forgetting `{children}`:** the wrapper then renders nothing inside.
- **Raw text in a `View`:** text children must be inside `<Text>` in React Native.
- **Self-closing tag with content:** `<Panel />` has no children; use `<Panel>...</Panel>`.
- **Misspelling `children`:** `child` or `Children` will be `undefined`.

## Exercises

1. **Highlight:** create `Highlight` that wraps text children in a yellow background.
2. **Screen wrapper:** build `Screen` with SafeAreaView, padding and a `title` prop that wraps any content.
3. **Collapsible idea:** make `Section` with a `title` and children, then use it three times with different content.

**Tomorrow (Day 24):** Reusable component: Card
