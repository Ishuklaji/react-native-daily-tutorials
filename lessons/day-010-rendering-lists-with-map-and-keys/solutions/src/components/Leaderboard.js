// Day 10 · Exercise 3 solution: a sorted leaderboard that updates live.
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const INITIAL_PLAYERS = [
  { id: 'p1', name: 'Ada', score: 40 },
  { id: 'p2', name: 'Grace', score: 55 },
  { id: 'p3', name: 'Linus', score: 30 },
  { id: 'p4', name: 'Margaret', score: 50 },
  { id: 'p5', name: 'Alan', score: 20 },
];

// Lookup array: index 0 → gold, 1 → silver, 2 → bronze.
const MEDALS = ['🥇', '🥈', '🥉'];

export default function Leaderboard() {
  const [players, setPlayers] = useState(INITIAL_PLAYERS);

  // Copy with [...] BEFORE sort, because sort() changes the array in place
  // and we must never change state directly.
  const ranked = [...players].sort((a, b) => b.score - a.score);

  const boostRandomPlayer = () => {
    const lucky = players[Math.floor(Math.random() * players.length)];
    // map returns a NEW array; only the lucky player gets a new object.
    setPlayers(players.map((p) => (p.id === lucky.id ? { ...p, score: p.score + 10 } : p)));
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Leaderboard</Text>

      {ranked.map((player, index) => (
        // Key by id (not index!) so each row stays attached to its player
        // when the order changes.
        <View key={player.id} style={styles.row}>
          <Text style={styles.rank}>{MEDALS[index] ?? `${index + 1}.`}</Text>
          <Text style={styles.name}>{player.name}</Text>
          <Text style={styles.score}>{player.score}</Text>
        </View>
      ))}

      <Button title="+10 to a random player" onPress={boostRandomPlayer} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, gap: 8 },
  title: { fontSize: 18, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rank: { width: 32, fontSize: 18 },
  name: { flex: 1, fontSize: 16 },
  score: { fontSize: 16, fontWeight: 'bold' },
});
