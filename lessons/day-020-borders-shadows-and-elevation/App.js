// Day 20: Borders, shadows and elevation
import React from 'react';
import { SafeAreaView, ScrollView, Text, StyleSheet } from 'react-native';
import BorderDemo from './src/components/BorderDemo';
import ShadowDemo from './src/components/ShadowDemo';

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Day 20: Borders, shadows and elevation</Text>
        <BorderDemo />
        <ShadowDemo />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 20, gap: 24 },
  title: { fontSize: 22, fontWeight: '700' },
});
