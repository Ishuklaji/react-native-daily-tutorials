// Day 22: Props - passing data to components
import React from 'react';
import { SafeAreaView, ScrollView, Text, StyleSheet } from 'react-native';
import ProfileCard from './src/components/ProfileCard';
import Badge from './src/components/Badge';

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Day 22: Props</Text>

        {/* Same component, different data: that's the power of props. */}
        <ProfileCard name="Ada Lovelace" role="Mathematician" age={36} isOnline />
        <ProfileCard name="Alan Turing" role="Computer Scientist" age={41} />
        {/* `role` and `isOnline` omitted: defaults are used. */}
        <ProfileCard name="New Member" age={20} />

        <Text style={styles.subtitle}>Badges</Text>
        <Badge label="Default" />
        <Badge label="Success" color="#16a34a" />
        <Badge label="Danger" color="#dc2626" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 20, gap: 14 },
  title: { fontSize: 22, fontWeight: '700' },
  subtitle: { fontSize: 18, fontWeight: '600', marginTop: 10 },
});
