import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

// Day 11: Core components: View and Text.
// Copy App.js AND the src/ folder into your playground app, then run
// `npx expo start`.
//
// Every screen you will ever build in React Native is made mostly of two
// components: <View> (a box) and <Text> (words). Each card below explores one
// part of them.
import BoxesDemo from './src/components/BoxesDemo';
import NestedTextDemo from './src/components/NestedTextDemo';
import TruncateDemo from './src/components/TruncateDemo';
import TextRulesDemo from './src/components/TextRulesDemo';

export default function App() {
  return (
    // The outermost View fills the whole screen (flex: 1, more on Day 16)
    // and gives it a background color.
    <View style={styles.screen}>
      <View style={styles.header}>
        {/* accessibilityRole="header" tells screen readers (VoiceOver,
            TalkBack) that this Text is a heading. It changes nothing visually. */}
        <Text style={styles.title} accessibilityRole="header">
          Day 11: View and Text
        </Text>
        <Text style={styles.subtitle}>Boxes hold things. Text shows words.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <BoxesDemo />
        <NestedTextDemo />
        <TruncateDemo />
        <TextRulesDemo />
      </ScrollView>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f7ff',
  },
  header: {
    backgroundColor: '#4f46e5',
    paddingTop: 64,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#e0e7ff',
    marginTop: 4,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
});
