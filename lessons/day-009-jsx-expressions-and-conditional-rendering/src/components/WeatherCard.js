import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

// More than two cases? A ternary chain gets hard to read fast.
// Instead, put the if / else logic in a normal helper function that
// RETURNS the value (or JSX) you need, and call it inside { }.
// Calling a function is an expression, so it's allowed in JSX.
function getAdvice(temp) {
  if (temp < 0) return { emoji: '🥶', text: 'Freezing! Stay inside.', color: '#2563eb' };
  if (temp < 15) return { emoji: '🧥', text: 'Bring a jacket.', color: '#0891b2' };
  if (temp < 25) return { emoji: '🙂', text: 'Lovely day for a walk.', color: '#16a34a' };
  return { emoji: '🥵', text: 'Hot! Drink some water.', color: '#dc2626' };
}

export default function WeatherCard() {
  // This component keeps its own state. (Passing values in from the
  // parent is what props are for: Day 22.)
  const [temp, setTemp] = useState(18);

  // Statements before the return...
  const advice = getAdvice(temp);
  const fahrenheit = Math.round((temp * 9) / 5 + 32);

  // ...expressions inside it.
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Weather</Text>

      {/* Math and function calls are expressions */}
      <Text style={styles.temp}>
        {temp}°C / {fahrenheit}°F {advice.emoji}
      </Text>

      {/* An object property chosen by the helper */}
      <Text style={{ color: advice.color }}>{advice.text}</Text>

      {/* && with a real boolean (temp >= 30), never with a bare number */}
      {temp >= 30 && <Text style={styles.warning}>⚠️ Heat warning in effect</Text>}

      <View style={styles.buttons}>
        <Button title="−5°" onPress={() => setTemp(temp - 5)} />
        <Button title="+5°" onPress={() => setTemp(temp + 5)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  temp: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  warning: {
    color: '#b45309',
    fontWeight: '600',
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
});
