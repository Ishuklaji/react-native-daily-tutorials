import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

// Uses the fonts loaded in App.js. Names must match the keys given to useFonts.
export default function CustomFontDemo() {
  const [bold, setBold] = useState(false);

  return (
    <View style={styles.card}>
      <Text style={[styles.text, { fontFamily: bold ? 'Inter_700Bold' : 'Inter_400Regular' }]}>
        This text uses the Inter font ({bold ? 'Bold' : 'Regular'}).
      </Text>
      <Pressable style={styles.button} onPress={() => setBold((b) => !b)}>
        <Text style={styles.buttonText}>Toggle weight</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, gap: 12 },
  text: { fontSize: 18, lineHeight: 26 },
  button: { backgroundColor: '#2563eb', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
