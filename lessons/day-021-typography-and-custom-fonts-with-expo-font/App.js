// Day 21: Typography and custom fonts with expo-font
import React from 'react';
import { SafeAreaView, ScrollView, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';
import { Inter_400Regular, Inter_700Bold } from '@expo-google-fonts/inter';
import TextStyles from './src/components/TextStyles';
import CustomFontDemo from './src/components/CustomFontDemo';

export default function App() {
  // useFonts loads fonts asynchronously; `loaded` flips to true when ready.
  const [loaded, error] = useFonts({ Inter_400Regular, Inter_700Bold });

  // Wait for fonts (or an error) before rendering to avoid a font "flash".
  if (!loaded && !error) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Day 21: Typography and custom fonts</Text>
        <TextStyles />
        <CustomFontDemo />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, gap: 24 },
  title: { fontSize: 22, fontWeight: '700' },
});
