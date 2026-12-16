import { StyleSheet, Text, View } from 'react-native';

// A component is a function that returns JSX.
// - The name starts with a CAPITAL letter (AppHeader, not appHeader).
// - The file name usually matches the component name.
// - `export default` means the importing file can pick any name,
//   but by convention it uses the same name: import AppHeader from '...'.

// Plain JavaScript values above the component are fine. They're created once.
const APP_NAME = 'Component Playground';

export default function AppHeader() {
  // You can run normal JavaScript before the return...
  const today = new Date().toDateString();

  // ...and drop JavaScript VALUES into JSX with curly braces { }.
  // (Day 9 goes much deeper into { } expressions.)
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{APP_NAME}</Text>
      <Text style={styles.subtitle}>Day 8 · {today}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#4f46e5',
    paddingTop: 60, // room for the phone's status bar / notch
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#c7d2fe',
    marginTop: 4,
  },
});
