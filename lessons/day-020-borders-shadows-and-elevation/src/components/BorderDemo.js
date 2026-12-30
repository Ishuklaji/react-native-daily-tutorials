import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Shows borderWidth, borderColor, borderRadius and per-side borders.
export default function BorderDemo() {
  return (
    <View style={styles.row}>
      <View style={[styles.box, styles.plain]}><Text>border</Text></View>
      <View style={[styles.box, styles.rounded]}><Text>radius</Text></View>
      <View style={[styles.box, styles.circle]}><Text>circle</Text></View>
      <View style={[styles.box, styles.bottomOnly]}><Text>bottom</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  box: { width: 80, height: 80, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  plain: { borderWidth: 2, borderColor: '#2563eb' },
  rounded: { borderWidth: 2, borderColor: '#16a34a', borderRadius: 16 },
  // borderRadius of half the size makes a circle
  circle: { borderWidth: 3, borderColor: '#dc2626', borderRadius: 40 },
  // Only one side gets a border
  bottomOnly: { borderBottomWidth: 4, borderBottomColor: '#9333ea' },
});
