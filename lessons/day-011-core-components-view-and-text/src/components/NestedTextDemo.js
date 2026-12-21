import { Linking, StyleSheet, Text, View } from 'react-native';
import { cardStyles } from './cardStyles';

// TEXT: THE WORDS.
// Every piece of text on screen must live inside a <Text>. Text is special
// in two ways that View is not:
//   1. Text can NEST inside Text, and the inner pieces flow inline, like
//      words in a sentence (Views would stack as separate boxes).
//   2. Nested Text INHERITS text styles (color, fontSize, fontWeight...) from
//      the Text around it. Views never pass text styles down.

const DOCS_URL = 'https://reactnative.dev/docs/text';

export default function NestedTextDemo() {
  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.cardTitle}>Text: nesting and inheritance</Text>

      <Text style={cardStyles.label}>Inline styling</Text>
      {/* One paragraph, several styles. The inner <Text>s don't start new
          lines; they wrap together with the rest of the sentence.
          {' '} adds a space that JSX would otherwise trim at a line break. */}
      <Text style={styles.paragraph}>
        Text can be <Text style={styles.bold}>bold</Text>,{' '}
        <Text style={styles.italic}>italic</Text>, or{' '}
        <Text style={styles.highlight}>highlighted</Text>, all in one paragraph that wraps
        naturally when it reaches the edge of the screen.
      </Text>

      <Text style={cardStyles.label}>Children inherit from parent Text</Text>
      <Text style={styles.bigRed}>
        The parent is red and 18 points.
        <Text style={styles.bold}> This child only says bold, but it is still red and 18.</Text>
      </Text>

      <Text style={cardStyles.label}>Views do NOT pass text styles down</Text>
      <View style={styles.darkPanel}>
        {/* This Text gets no color, so it uses the default (black on most
            devices), even though its parent View is dark. Hard to read! */}
        <Text>I am black text on a dark View. 😬</Text>
        {/* The fix: give the Text its own color. */}
        <Text style={styles.lightText}>I set my own color, so I am readable. ✅</Text>
      </View>

      <Text style={cardStyles.label}>Line breaks</Text>
      {/* A line break in your JSX source is NOT a line break on screen.
          Use {'\n'} (a newline inside a JS string) where you want one. */}
      <Text>
        Roses are red,{'\n'}
        Views are boxes,{'\n'}
        put words in Text{'\n'}
        and nobody panics.
      </Text>

      <Text style={cardStyles.label}>Pressable and selectable text</Text>
      {/* Text has its own onPress, perfect for inline links.
          accessibilityRole="link" tells screen readers what it is. */}
      <Text>
        Read the{' '}
        <Text
          style={styles.link}
          accessibilityRole="link"
          onPress={() => Linking.openURL(DOCS_URL)}
        >
          official Text docs
        </Text>{' '}
        for every prop.
      </Text>
      {/* selectable lets the user long-press to select and copy the text. */}
      <Text selectable style={styles.code}>
        Long-press to copy me: EXPO-DAY-11
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
  },
  bold: { fontWeight: 'bold' },
  italic: { fontStyle: 'italic' },
  highlight: { backgroundColor: '#fef08a' },
  bigRed: {
    color: '#dc2626',
    fontSize: 18,
  },
  darkPanel: {
    backgroundColor: '#1f2937',
    padding: 12,
    borderRadius: 8,
    gap: 6,
  },
  lightText: {
    color: '#f9fafb',
  },
  link: {
    color: '#2563eb',
    textDecorationLine: 'underline',
  },
  code: {
    backgroundColor: '#f3f4f6',
    padding: 8,
    borderRadius: 6,
  },
});
