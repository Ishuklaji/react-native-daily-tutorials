import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Built-in typography props that work with the system font.
export default function TextStyles() {
  return (
    <View style={styles.card}>
      <Text style={styles.size}>fontSize 24</Text>
      <Text style={styles.bold}>fontWeight bold</Text>
      <Text style={styles.italic}>fontStyle italic</Text>
      <Text style={styles.spaced}>LETTER SPACING</Text>
      <Text style={styles.line}>
        lineHeight controls vertical space between lines, which makes paragraphs easier to read.
      </Text>
      <Text style={styles.deco}>textDecorationLine underline</Text>
      <Text style={styles.center}>textAlign center</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, gap: 8 },
  size: { fontSize: 24 },
  bold: { fontWeight: '700' },
  italic: { fontStyle: 'italic' },
  spaced: { letterSpacing: 4 },
  line: { lineHeight: 26, fontSize: 16 },
  deco: { textDecorationLine: 'underline' },
  center: { textAlign: 'center' },
});
