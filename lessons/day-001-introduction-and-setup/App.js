import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, React Native! 👋</Text>
      <Text style={styles.subtitle}>Day 01 of learning React Native</Text>

      <Text style={styles.counter}>You pressed the button {count} times</Text>
      <Button title="Press me" onPress={() => setCount(count + 1)} />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // fill the whole screen
    backgroundColor: '#f5f7ff',
    alignItems: 'center', // center horizontally
    justifyContent: 'center', // center vertically
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e1e2f',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
    marginBottom: 32,
  },
  counter: {
    fontSize: 18,
    marginBottom: 12,
  },
});
