// A tiny layout component: places its children side by side.
import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Row({ children, gap = 8 }) {
  return <View style={[styles.row, { gap }]}>{children}</View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
});
