import { StyleSheet, Text, View } from 'react-native';

// The same box written two ways.
export default function InlineVsSheet() {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Inline vs StyleSheet</Text>

      {/* Inline: style object written right in the JSX. Fine for one-offs. */}
      <View style={{ backgroundColor: '#fde68a', padding: 12, borderRadius: 8 }}>
        <Text style={{ color: '#78350f', fontWeight: '600' }}>Inline style</Text>
      </View>

      {/* StyleSheet: named, reusable, easy to read. */}
      <View style={styles.box}>
        <Text style={styles.boxText}>StyleSheet style</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 24 },
  heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#1e1b4b' },
  box: { backgroundColor: '#bbf7d0', padding: 12, borderRadius: 8, marginTop: 8 },
  boxText: { color: '#14532d', fontWeight: '600' },
});
