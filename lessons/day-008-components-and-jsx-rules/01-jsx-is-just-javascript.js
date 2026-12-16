// Day 8: JSX is "just JavaScript" in disguise.
// Run with: node 01-jsx-is-just-javascript.js
//
// Node can't read JSX (the <Tag /> syntax) on its own. In an Expo app,
// a tool called Babel quietly converts every piece of JSX into a normal
// function call before your code runs. This file does that conversion
// BY HAND so you can see what really happens.

// ---------------------------------------------------------------------------
// 1. A tiny fake version of React's element creator.
//    React's real one is called `jsx()` (older: `React.createElement()`).
//    It just builds a plain object that DESCRIBES what to show.
// ---------------------------------------------------------------------------
function createElement(type, props, ...children) {
  return { type, props: { ...props, children } };
}

// ---------------------------------------------------------------------------
// 2. What you write vs. what Babel produces
// ---------------------------------------------------------------------------

// You write:
//   <Text style={styles.title}>Hello</Text>
// Babel produces:
const hello = createElement('Text', { style: 'title' }, 'Hello');
console.log('1) A single element is just an object:');
console.log(JSON.stringify(hello, null, 2));

// You write:
//   <View>
//     <Text>Line 1</Text>
//     <Text>Line 2</Text>
//   </View>
// Babel produces nested calls: children are just extra arguments.
const nested = createElement(
  'View',
  null,
  createElement('Text', null, 'Line 1'),
  createElement('Text', null, 'Line 2')
);
console.log('\n2) Nesting = calls inside calls:');
console.log(JSON.stringify(nested, null, 2));

// ---------------------------------------------------------------------------
// 3. Why must a component return ONE root element?
//    Because `return` can only return ONE value. Two sibling calls side by
//    side is not valid JavaScript:
//
//      return createElement('Text', ...) createElement('Text', ...);  // SyntaxError
//
//    The fix is to wrap them in a parent (a View, or a Fragment <>...</>).
// ---------------------------------------------------------------------------
const Fragment = 'Fragment'; // React's real Fragment renders nothing extra

function TwoLines() {
  return createElement(
    Fragment,
    null,
    createElement('Text', null, 'First'),
    createElement('Text', null, 'Second')
  );
}

// ---------------------------------------------------------------------------
// 4. A component is just a function that returns elements.
//    When JSX uses a Capitalized name like <Greeting />, Babel passes the
//    FUNCTION itself as the type (not a string). That is why component names
//    must start with a capital letter: <greeting /> would become the string
//    'greeting', which React treats as a built-in tag and can't find.
// ---------------------------------------------------------------------------
function Greeting() {
  return createElement('Text', null, 'Hi from a component!');
}

// <View><Greeting /><TwoLines /></View>  becomes:
const app = createElement('View', null, createElement(Greeting, null), createElement(TwoLines, null));

// ---------------------------------------------------------------------------
// 5. A mini "renderer": turns the element tree into indented text.
//    React Native does the same idea, but creates real native views.
// ---------------------------------------------------------------------------
function render(element, depth = 0) {
  const pad = '  '.repeat(depth);

  // Plain strings and numbers are text content
  if (typeof element === 'string' || typeof element === 'number') {
    return `${pad}"${element}"\n`;
  }

  const { type, props } = element;

  // A component: CALL the function to find out what it returns, then render that
  if (typeof type === 'function') {
    return `${pad}<${type.name}> (component, called it)\n` + render(type(props), depth + 1);
  }

  // A built-in element: print it, then render its children
  let out = `${pad}<${type}>\n`;
  for (const child of props.children) {
    out += render(child, depth + 1);
  }
  return out;
}

console.log('\n3) Rendering a tree that contains components:');
console.log(render(app));

// Takeaways:
// - JSX = function calls that build plain objects ("React elements").
// - Children are arguments, so nesting is natural.
// - return gives back ONE value, so you need ONE root element.
// - Capitalized names are components (functions React calls for you).
