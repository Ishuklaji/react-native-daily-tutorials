// A wrapper component: whatever is placed between <Panel> tags arrives as `children`.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Panel({ title, children }) {
  return (
    <View style={styles.panel}>
      {/* Optional title comes from a normal prop */}
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {/* children can be text, elements, or many elements */}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  title: { fontSize: 18, fontWeight: '700' },
});
