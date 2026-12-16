# Day 8: React basics: components and JSX rules

Over the last five days (Days 3–7) you learned the modern JavaScript that React Native is built on: arrow functions, destructuring, array methods, modules and async code. Today you start using **React** itself. You'll learn the two ideas everything else in this course rests on: **components** and **JSX**.

By the end of today you'll know what a component is, how to write one, what JSX really turns into, the six JSX rules that cause most beginner errors, and you'll build a screen out of five small components spread across several files.

## How to run today's examples

One plain JavaScript file you run with Node, plus an Expo app.

```bash
cd lessons/day-008-components-and-jsx-rules
node 01-jsx-is-just-javascript.js
```

For the app, copy [`App.js`](App.js) **and the [`src/`](src) folder** into your playground app, then run `npx expo start`. See [`SETUP.md`](SETUP.md).

## Key concepts

### 1. What is a component?

A **component** is a reusable piece of UI: a header, a button, a profile card, a whole screen. In modern React a component is simply a **JavaScript function that returns JSX**:

```js
import { Text } from 'react-native';

export default function Greeting() {
  return <Text>Hello!</Text>;
}
```

That's it. You then use it like a tag, as many times as you like:

```js
<Greeting />
<Greeting />
```

Every app is a **tree of components**. `App` is the root; it renders other components, which render other components, all the way down to the built-in ones (`View`, `Text`, `Image`...) that React Native turns into real native views on the phone:

```
App
├── AppHeader
│   └── View > Text, Text
├── ScrollView
│   ├── AboutMe
│   │   ├── Avatar
│   │   └── Bio
│   └── JsxRules
│       └── CheckMark
└── Footer
```

Splitting UI into components gives you:

- **Reuse:** write a card once, show it 50 times.
- **Readability:** `App.js` reads like a table of contents instead of 400 lines of nested Views.
- **Isolation:** a bug in the footer lives in `Footer.js`.

> You may see older code with `class Greeting extends React.Component`. Those are **class components**. They still work, but new code uses **function components** and hooks (like `useState`, which you've already peeked at). This course uses function components only.

### 2. Writing components: the shape

All of these are valid components:

```js
// Function declaration (most common for exported components)
export default function AppHeader() {
  const today = new Date().toDateString(); // normal JS before the return
  return <Text>{today}</Text>;
}

// Arrow function with a block body
const Avatar = () => {
  return <Text>🧑‍💻</Text>;
};

// Arrow function with an implicit return: wrap the JSX in ( )
export const Footer = () => (
  <View>
    <Text>Made with components</Text>
  </View>
);
```

Conventions you'll see everywhere:

| Convention | Example |
|---|---|
| Name is **PascalCase** (capital first letter) | `ProfileCard`, not `profileCard` |
| **One main component per file**, file named after it | `src/components/ProfileCard.js` |
| Components live in a `components/` folder | `src/components/...` |
| Multi-line JSX is wrapped in `( )` after `return` | `return ( <View>...</View> );` |
| Styles are defined **outside** the component | `const styles = StyleSheet.create({...})` at the bottom |

Components are exported and imported exactly like any module from Day 6: `export default` → `import AppHeader from './AppHeader'`; named export → `import { Footer } from './Footer'`.

### 3. What JSX actually is

JSX looks like HTML, but it is **JavaScript**. Before your app runs, a tool called **Babel** (built into Expo) converts every JSX tag into a function call:

```js
// You write:
<Text style={styles.title}>Hello</Text>

// Babel turns it into (roughly):
jsx(Text, { style: styles.title, children: 'Hello' })
```

The call returns a plain object (a **React element**) that *describes* what should be on screen. React then compares these descriptions and updates the real native views for you.

Run [`01-jsx-is-just-javascript.js`](01-jsx-is-just-javascript.js) to see this with a tiny hand-made version of `createElement`. Once you see that JSX is "just function calls", almost every JSX rule makes sense.

### 4. The six JSX rules

**Rule 1: Return one root element.**
A function can only return one value, so a component must return one element. Wrap siblings in a `View`, or in a **Fragment** (`<>...</>`) if you don't want an extra box on screen:

```js
// ❌ Adjacent JSX elements must be wrapped in an enclosing tag
return (
  <Text>Name</Text>
  <Text>Bio</Text>
);

// ✅ Fragment: groups them without adding a View
return (
  <>
    <Text>Name</Text>
    <Text>Bio</Text>
  </>
);
```

**Rule 2: Close every tag.**
Tags with children have a closing tag; tags without children **self-close**:

```js
<View>...</View>
<Image source={logo} style={styles.logo} />
<AppHeader />
```

**Rule 3: Use curly braces for JavaScript.**
Inside JSX, `{ }` means "evaluate this JavaScript expression":

```js
<Text>{APP_NAME}</Text>
<Text>Day {3 + 5}</Text>
{/* style: outer {} = "JavaScript here", inner {} = an object */}
<Text style={{ fontSize: 20 }}>Big</Text>
```

Only **expressions** (things that produce a value) are allowed, not statements like `if` or `for`. Tomorrow (Day 9) is all about expressions and conditional rendering.

**Rule 4: Prop names are camelCase, and `style` takes objects.**
These are JavaScript object keys, so they follow JavaScript naming: `onPress`, `backgroundColor`, `numberOfLines`. There are no CSS strings and no units like `px`:

```js
// ❌ <Text style="font-size: 16px" onpress={...}>
// ✅ <Text style={{ fontSize: 16 }} onPress={...}>
```

**Rule 5: No HTML, and all text goes inside `<Text>`.**
React Native has no `div`, `p`, `span` or `img`. Use `View`, `Text` and `Image`. Putting raw text directly inside a `View` crashes with *"Text strings must be rendered within a `<Text>` component"*:

```js
// ❌ <View>Hello</View>
// ✅ <View><Text>Hello</Text></View>
```

**Rule 6: Component names start with a capital letter.**
JSX uses the first letter to decide: lowercase (`<view>`) means "a built-in tag called 'view'", capitalized (`<CheckMark />`) means "call my `CheckMark` function". React Native has no lowercase built-in tags, so a lowercase component name fails.

**Bonus: comments in JSX** go inside braces as block comments:

```js
<View>
  {/* This is a comment inside JSX */}
  <Text>Hi</Text>
</View>
```

### 5. Don't define components inside components

```js
// ❌ Bio is re-created on every render of AboutMe
export default function AboutMe() {
  function Bio() { return <Text>...</Text>; }
  return <Bio />;
}

// ✅ Define it once, at the top level of the file
function Bio() { return <Text>...</Text>; }
export default function AboutMe() {
  return <Bio />;
}
```

When a component is defined inside another, React sees a *brand-new* component type on every render. It throws the old one away and builds a new one, which is slow and wipes out any state inside it (typed text, scroll position...). Always define components at the top level of a file.

## Code walkthrough

- [`01-jsx-is-just-javascript.js`](01-jsx-is-just-javascript.js): builds elements with a hand-made `createElement`, shows how nesting becomes calls inside calls, why you need one root (a Fragment), why component names are capitalized, and a mini renderer that **calls** component functions to find out what they return. That last part is exactly what React does.
- The Expo app:
  ```
  App.js                          assembles the screen from components
  src/components/AppHeader.js     default export, JS values in { }
  src/components/Avatar.js        a tiny single-purpose component
  src/components/AboutMe.js       composition (uses Avatar), a private Bio component, a Fragment
  src/components/JsxRules.js      each JSX rule, with the wrong version in a comment
  src/components/Footer.js        named export + arrow function with implicit return
  ```
  - `App.js` contains almost no UI of its own. It reads like a list of sections, which is the goal.
  - `<AboutMe />` is rendered **twice** to show reuse. Each copy is independent.
  - `AboutMe.js` has a `Bio` component that isn't exported. Only that file can use it, and it's defined **outside** `AboutMe` (concept 5).
  - `JsxRules.js` is a safe place to experiment: un-comment one of the "WRONG" lines, save, read the error that Expo shows, then undo it. Learning to recognize these messages now will save you hours later.
  - Every file keeps its own `StyleSheet` at the bottom, so each component is self-contained. You'll study styling properly from Day 14.

Right now `Avatar` always shows the same emoji and `AboutMe` always says "Your Name". Making components configurable is what **props** are for (Day 22). For the next few days you'll focus on JSX and the core components.

## Common mistakes and tips

- **"Adjacent JSX elements must be wrapped in an enclosing tag."** You returned two siblings. Wrap them in a `View` or `<>...</>`.
- **"Text strings must be rendered within a `<Text>` component."** You put text (or a stray space or character, like a `;` after a closing tag) directly inside a `View`.
- **"Element type is invalid... got: undefined."** Usually an import mistake: you used `import Footer from` for a **named** export (needs `{ Footer }`), or the other way around. Check how the file exports.
- **Lowercase component names.** `function header()` + `<header />` won't work. Use `Header`.
- **Forgetting `return`.** With a block body `() => { <Text /> }` nothing is returned, so nothing shows. Use `return`, or switch to `() => ( <Text /> )`.
- **`return` on its own line.** `return` followed by a newline returns `undefined`. Put the opening `(` on the same line as `return`.
- **Tip:** if a component file grows past ~150 lines, look for a piece you can pull out into its own component.
- **Tip:** in the terminal running Expo, press `j` to open React Native DevTools (Day 2). The **Components** tab shows your component tree live, with the same names you chose.

## Exercises

1. **Your own component:** create `src/components/Hobbies.js` that shows a title "My hobbies" and three hobbies, each in its own `<Text>`. Render it in `App.js` between `AboutMe` and `JsxRules`. Give its outer `View` a white background and some padding so it looks like a card. Then replace that `View` with a Fragment and notice the card disappears: a Fragment groups elements without adding a box, so it can't have a style.
2. **Break it on purpose:** in `JsxRules.js`, trigger each of these errors one at a time and write down the exact message Expo shows: two root elements, text directly inside a `View`, an unclosed `<Image>`, and a lowercase component name. Fix each one before moving to the next.
3. **Refactor:** `AppHeader` shows the app name and the date. Split it into two components, `AppTitle` and `TodayLabel`, in the same file (both at the top level, not nested). `AppHeader` should render both. Then move `TodayLabel` into its own file with a **named** export and import it correctly.

**Tomorrow (Day 9):** JSX expressions and conditional rendering.
