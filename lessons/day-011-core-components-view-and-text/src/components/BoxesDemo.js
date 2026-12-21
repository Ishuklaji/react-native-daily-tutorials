import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { cardStyles } from './cardStyles';

// VIEW: THE BOX.
// A <View> is an invisible rectangle. On its own it shows nothing; you give it
// a size, a background, padding, borders... and you put other things inside it.
// It's React Native's version of an HTML <div>, and on the phone it becomes a
// real native view (UIView on iOS, android.view.ViewGroup on Android).

export default function BoxesDemo() {
  // onLayout (below) tells us how big a View ended up on screen.
  // null means "not measured yet".
  const [size, setSize] = useState(null);

  function handleLayout(event) {
    // event.nativeEvent.layout = { x, y, width, height }, measured in
    // "points" (density-independent pixels; units are Day 15).
    const { width, height } = event.nativeEvent.layout;
    setSize({ width: Math.round(width), height: Math.round(height) });
  }

  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.cardTitle}>View: the box</Text>
      <Text style={cardStyles.muted}>
        Views nest inside Views. By default children stack top to bottom.
      </Text>

      <Text style={cardStyles.label}>Nested boxes</Text>
      {/* A View inside a View inside a View. Each one adds its own padding and
          background, so you can see where every box starts and ends. */}
      <View style={styles.outer}>
        <Text style={styles.boxLabel}>outer View</Text>
        <View style={styles.middle}>
          <Text style={styles.boxLabel}>middle View</Text>
          <View style={styles.inner}>
            <Text style={styles.boxLabel}>inner View</Text>
          </View>
        </View>
      </View>

      <Text style={cardStyles.label}>Children stack in a column...</Text>
      <View style={styles.stack}>
        <View style={[styles.box, styles.red]} />
        <View style={[styles.box, styles.amber]} />
        <View style={[styles.box, styles.green]} />
      </View>

      {/* flexDirection: 'row' puts children side by side. Flexbox gets three
          whole lessons starting on Day 16; for now just notice the difference. */}
      <Text style={cardStyles.label}>...unless the parent says row</Text>
      <View style={styles.row}>
        <View style={[styles.box, styles.red]} />
        <View style={[styles.box, styles.amber]} />
        <View style={[styles.box, styles.green]} />
      </View>

      <Text style={cardStyles.label}>An empty View as a divider</Text>
      <Text>Above the line</Text>
      {/* A View with no children is self-closing. Give it a height and a
          color and it becomes a line. Very common for dividers and spacers. */}
      <View style={styles.divider} />
      <Text>Below the line</Text>

      <Text style={cardStyles.label}>onLayout: how big am I?</Text>
      <View style={styles.measured} onLayout={handleLayout}>
        <Text style={styles.measuredText}>
          {size ? `I am ${size.width} × ${size.height} points` : 'Measuring…'}
        </Text>
        <Text style={cardStyles.muted}>Rotate your phone: the width updates.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    backgroundColor: '#e0e7ff',
    padding: 12,
    borderRadius: 8,
  },
  middle: {
    backgroundColor: '#c7d2fe',
    padding: 12,
    borderRadius: 8,
    marginTop: 6,
  },
  inner: {
    backgroundColor: '#a5b4fc',
    padding: 12,
    borderRadius: 8,
    marginTop: 6,
  },
  boxLabel: {
    color: '#312e81',
    fontWeight: '500',
  },
  stack: {
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    gap: 6,
  },
  box: {
    width: 48,
    height: 48,
    borderRadius: 6,
  },
  // A style array like [styles.box, styles.red] merges both; later ones win.
  red: { backgroundColor: '#f87171' },
  amber: { backgroundColor: '#fbbf24' },
  green: { backgroundColor: '#34d399' },
  divider: {
    height: 1,
    backgroundColor: '#d1d5db',
  },
  measured: {
    borderWidth: 2,
    borderColor: '#4f46e5',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 12,
  },
  measuredText: {
    fontWeight: '600',
  },
});
