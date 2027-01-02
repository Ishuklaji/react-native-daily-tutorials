// A small label, used inside Panels to show composition.
import React from 'react';
import { Text, StyleSheet } from 'react-native';

export default function Tag({ children }) {
  return <Text style={styles.tag}>{children}</Text>;
}

const styles = StyleSheet.create({
  tag: {
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
    fontWeight: '600',
  },
});
