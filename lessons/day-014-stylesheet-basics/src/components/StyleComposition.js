import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Combine styles with arrays: later items override earlier ones.
export default function StyleComposition() {
  const [active, setActive] = useState(false);

  return (
    <View>
      <Text style={styles.heading}>Combining styles</Text>
      <Pressable
        onPress={() => setActive(!active)}
        style={[styles.button, active && styles.buttonActive]}
        accessibilityRole="button"
      >
        <Text style={[styles.label, active && styles.labelActive]}>
          {active ? 'Active (tap to turn off)' : 'Inactive (tap to turn on)'}
        </Text>
      </Pressable>

      {/* Array with an extra inline override at the end */}
      <View style={[styles.button, styles.danger, { marginTop: 12, opacity: 0.8 }]}>
        <Text style={styles.labelActive}>Base + danger + inline override</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#1e1b4b' },
  button: { backgroundColor: '#e0e7ff', padding: 14, borderRadius: 10, alignItems: 'center' },
  buttonActive: { backgroundColor: '#4f46e5' },
  danger: { backgroundColor: '#dc2626' },
  label: { color: '#3730a3', fontWeight: '600' },
  labelActive: { color: 'white', fontWeight: '600' },
});
