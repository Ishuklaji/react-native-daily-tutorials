import { StyleSheet, Text, View } from 'react-native';

// The same family of colors written in different formats.
const swatches = [
  { label: "Name: 'tomato'", color: 'tomato' },
  { label: "Hex: '#4f46e5'", color: '#4f46e5' },
  { label: "Short hex: '#0a8'", color: '#0a8' },
  { label: "rgb(34, 197, 94)", color: 'rgb(34, 197, 94)' },
  { label: "rgba(0, 0, 0, 0.4) (transparent)", color: 'rgba(0, 0, 0, 0.4)' },
  { label: "hsl(280, 70%, 50%)", color: 'hsl(280, 70%, 50%)' },
  { label: "Hex with alpha: '#4f46e580'", color: '#4f46e580' },
];

export default function ColorFormats() {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Color formats</Text>
      {swatches.map((s) => (
        <View key={s.label} style={styles.row}>
          <View style={[styles.swatch, { backgroundColor: s.color }]} />
          <Text style={styles.label}>{s.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 24 },
  heading: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  swatch: { width: 48, height: 32, borderRadius: 6, marginRight: 12 },
  label: { fontSize: 14 },
});
