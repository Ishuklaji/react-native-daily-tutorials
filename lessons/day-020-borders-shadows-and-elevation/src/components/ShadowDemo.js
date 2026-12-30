import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';

// A card with a cross-platform shadow. Tap to raise or lower it.
export default function ShadowDemo() {
  const [level, setLevel] = useState(1);
  const elevation = level * 4;

  return (
    <View>
      <Pressable onPress={() => setLevel((l) => (l % 4) + 1)}>
        <View
          style={[
            styles.card,
            // iOS uses shadow* props
            { shadowOpacity: 0.1 + level * 0.05, shadowRadius: elevation, shadowOffset: { width: 0, height: level * 2 } },
            // Android uses elevation only
            { elevation },
          ]}
        >
          <Text style={styles.text}>Tap me: level {level}</Text>
          <Text style={styles.note}>Platform: {Platform.OS}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', // shadows need a background color to show
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
  },
  text: { fontSize: 18, fontWeight: '600' },
  note: { color: '#64748b', marginTop: 4 },
});
