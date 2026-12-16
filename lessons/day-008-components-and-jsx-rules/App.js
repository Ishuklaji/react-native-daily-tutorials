import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, View } from 'react-native';

// Day 8: building a screen out of small components.
// Copy App.js AND the src/ folder into your playground app, then run
// `npx expo start`.
//
// App is itself a component: a function that returns JSX.
// It doesn't draw much on its own. Instead it ASSEMBLES other components,
// like LEGO bricks. Each brick lives in its own file (Day 6 modules).
import AppHeader from './src/components/AppHeader'; // default export
import AboutMe from './src/components/AboutMe'; // default export
import JsxRules from './src/components/JsxRules'; // default export
import { Footer } from './src/components/Footer'; // NAMED export -> curly braces

// Component names start with a Capital letter: App, AppHeader, AboutMe...
export default function App() {
  // Everything inside return(...) is JSX. The parentheses let us spread
  // it over many lines safely.
  return (
    // Rule: ONE root element. Here the root is the outer View.
    <View style={styles.screen}>
      <AppHeader />

      {/* ScrollView lets the content scroll if it's taller than the screen.
          (You'll study it properly on Day 43.) */}
      <ScrollView contentContainerStyle={styles.content}>
        <AboutMe />
        <JsxRules />

        {/* Components are reusable: render the same one twice and you get
            two independent copies. Try adding a third <AboutMe />! */}
        <AboutMe />
      </ScrollView>

      <Footer />

      {/* Self-closing: a component with no children ends in /> */}
      <StatusBar style="light" />
    </View>
  );
}

// Styles live OUTSIDE the component so they are created once, not on every render.
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f7ff',
  },
  content: {
    padding: 16,
    gap: 16, // space between the cards
  },
});
