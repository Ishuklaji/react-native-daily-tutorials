import { StyleSheet, Text, View } from 'react-native';

// This file uses a NAMED export (Day 6) instead of a default export.
// The importing file must use the exact name in curly braces:
//   import { Footer } from './src/components/Footer';
// Both styles are common. Pick one convention per project and stick to it.

// Arrow functions work for components too.
export const Footer = () => (
  // Wrapping JSX in ( ) after the arrow means "return this" (implicit return).
  <View style={styles.footer}>
    <Text style={styles.text}>Made with components 🧱</Text>
  </View>
);

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 16,
    paddingBottom: 32, // room for the home indicator on newer phones
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: 'white',
  },
  text: {
    color: '#888',
  },
});
