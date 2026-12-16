import { Image, StyleSheet, Text, View } from 'react-native';

// A component that SHOWS the JSX rules and also FOLLOWS each one.
// Each rule below has the WRONG version in a comment and the RIGHT version
// in real code. Try un-commenting a wrong version to see the error message,
// then undo it.

export default function JsxRules() {
  const rulesCount = 6;

  return (
    // Rule 1: one root element. Everything is inside this single View.
    // WRONG:  return (<Text>A</Text> <Text>B</Text>);
    <View style={styles.card}>
      {/* Rule 2: comments inside JSX use curly braces + block comments.
          WRONG: // a comment here would show up as text (or break the build) */}
      <Text style={styles.heading}>{rulesCount} JSX rules</Text>

      {/* Rule 3: every tag must be closed.
          Elements with no children self-close with />.
          WRONG: <Image source={...}>     (never closed)               */}
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.logo}
      />

      {/* Rule 4: attribute (prop) names are camelCase, and style takes an
          object, not a string.
          WRONG: <Text style="font-size: 16px" onpress={...}>           */}
      <Text style={{ fontSize: 15, fontStyle: 'italic' }}>
        Inline style objects use double braces: one pair for "JavaScript here",
        one pair for the object itself.
      </Text>

      {/* Rule 5: no HTML tags, and raw text must be inside <Text>.
          WRONG: <div>Hello</div>      (no div in React Native)
          WRONG: <View>Hello</View>    (text directly in a View crashes) */}
      <Text style={styles.rule}>✅ Text always lives inside a Text component</Text>

      {/* Rule 6: component names are Capitalized. Lowercase names are
          treated as built-in tags, which don't exist in React Native.
          WRONG: function checkMark() {...}  then  <checkMark />         */}
      <CheckMark />
    </View>
  );
}

// A small helper component, defined at the TOP LEVEL of the file.
function CheckMark() {
  return <Text style={styles.rule}>✅ Components start with a capital letter</Text>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e1e2f',
  },
  logo: {
    width: 40,
    height: 40, // remote images need a size, or they render 0×0 (Day 12)
  },
  rule: {
    color: '#15803d',
  },
});
