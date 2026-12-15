import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Day 7: async/await in a real app.
// Copy App.js AND the src/ folder into your playground app, then run
// `npx expo start`. Your phone needs an internet connection.
//
// Every async screen has the same three pieces of state:
//   loading  -> show a spinner
//   error    -> show a message
//   data     -> show the result
import { fetchUsers, fetchUsersBroken, fetchUserStats } from './src/api/users';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null); // { name, posts, todosDone, ... }

  // An async event handler. onPress doesn't care that it returns a promise.
  const loadUsers = async (simulateError = false) => {
    setLoading(true);
    setError(null);
    try {
      const result = simulateError ? await fetchUsersBroken() : await fetchUsers();
      setUsers(result);
    } catch (e) {
      // A failed request should never crash the app: catch it and show it.
      setError(e.message);
      setUsers([]);
    } finally {
      setLoading(false); // runs on success AND failure
    }
  };

  const loadStats = async (user) => {
    setStats({ name: user.name, loading: true });
    try {
      const result = await fetchUserStats(user.id); // two requests in parallel
      setStats({ name: user.name, ...result }); // Day 4 spread
    } catch (e) {
      setStats({ name: user.name, error: e.message });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Async users</Text>

      <View style={styles.buttons}>
        <Button title="Load users" onPress={() => loadUsers()} disabled={loading} />
        <Button
          title="Simulate error"
          color="#c0392b"
          onPress={() => loadUsers(true)}
          disabled={loading}
        />
      </View>

      {loading && <ActivityIndicator size="large" style={styles.spinner} />}
      {error && <Text style={styles.error}>⚠️ {error}</Text>}

      {stats && (
        <View style={styles.stats}>
          <Text style={styles.statsTitle}>{stats.name}</Text>
          {stats.loading && <Text>Loading stats...</Text>}
          {stats.error && <Text style={styles.error}>{stats.error}</Text>}
          {stats.posts !== undefined && (
            <Text>
              {stats.posts} posts · {stats.todosDone}/{stats.todosTotal} todos done
            </Text>
          )}
        </View>
      )}

      <ScrollView style={styles.list} contentContainerStyle={{ gap: 8 }}>
        {users.map((user) => (
          <View key={user.id} style={styles.card}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.meta}>
              {user.email} · {user.city}
            </Text>
            <Button title="Stats" onPress={() => loadStats(user)} />
          </View>
        ))}
        {!loading && !error && users.length === 0 && (
          <Text style={styles.meta}>Tap "Load users" to fetch from the internet.</Text>
        )}
      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 64,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  spinner: {
    marginVertical: 12,
  },
  error: {
    color: '#c0392b',
    marginVertical: 8,
  },
  stats: {
    backgroundColor: '#eaf4ea',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  statsTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  list: {
    flex: 1,
  },
  card: {
    backgroundColor: '#f4f6fb',
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    color: '#555',
  },
});
