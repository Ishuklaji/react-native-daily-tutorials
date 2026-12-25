import { StyleSheet, Text, View, useWindowDimensions, PixelRatio } from 'react-native';

// useWindowDimensions re-renders when the screen size changes (rotation).
export default function DimensionsDemo() {
  const { width, height } = useWindowDimensions();
  const ratio = PixelRatio.get();

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Units and dimensions</Text>
      <Text style={styles.info}>
        Window: {Math.round(width)} x {Math.round(height)} dp
      </Text>
      <Text style={styles.info}>
        Pixel ratio: {ratio} (so {Math.round(width * ratio)} physical px wide)
      </Text>

      {/* Fixed size in density-independent pixels */}
      <View style={styles.fixed}>
        <Text style={styles.boxText}>width: 120</Text>
      </View>

      {/* Percentage of the parent's width */}
      <View style={styles.percent}>
        <Text style={styles.boxText}>width: '50%'</Text>
      </View>

      {/* Computed from the screen width */}
      <View style={[styles.computed, { width: width * 0.8 - 32 }]}>
        <Text style={styles.boxText}>80% of screen minus padding</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 24 },
  heading: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  info: { fontSize: 14, marginBottom: 4 },
  fixed: { width: 120, height: 40, backgroundColor: '#4f46e5', justifyContent: 'center', marginTop: 8 },
  percent: { width: '50%', height: 40, backgroundColor: '#0ea5e9', justifyContent: 'center', marginTop: 8 },
  computed: { height: 40, backgroundColor: '#22c55e', justifyContent: 'center', marginTop: 8 },
  boxText: { color: 'white', paddingHorizontal: 8 },
});
