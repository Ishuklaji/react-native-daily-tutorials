import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

// Day 15: Colors, units and dimensions.
// Copy App.js AND the src/ folder into your playground app, then run
// `npx expo start`.
import ColorFormats from './src/components/ColorFormats';
import DimensionsDemo from './src/components/DimensionsDemo';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Day 15: Colors & Dimensions
        </Text>
        <Text style={styles.subtitle}>Color formats, units and screen size.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <ColorFormats />
        <DimensionsDemo />
      </ScrollView>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f7ff' },
  header: { backgroundColor: '#4f46e5', paddingTop: 64, paddingBottom: 16, paddingHorizontal: 20 },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: '#c7d2fe', marginTop: 4 },
  content: { padding: 16, paddingBottom: 48 },
});
