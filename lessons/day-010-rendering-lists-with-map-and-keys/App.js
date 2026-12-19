import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

// Day 10: Rendering lists with map and keys.
// Copy App.js AND the src/ folder into your playground app, then run
// `npx expo start`.
import { CONTACTS, createContact } from './src/data/contacts';
import KeyBugDemo from './src/components/KeyBugDemo';
import GroupedContacts from './src/components/GroupedContacts';

// A plain helper that returns JSX for one contact. Calling a function is an
// expression (Day 9), so we can call it inside .map(). On Day 22 you'll turn
// this into a real <ContactRow /> component that receives the contact as a prop.
function renderContact(contact) {
  return (
    // The key goes on the OUTERMOST element returned for each item.
    // contact.id is stable (it never changes) and unique (no two contacts
    // share it): exactly what a key needs.
    <View key={contact.id} style={styles.row}>
      <Text style={styles.avatar}>{contact.emoji}</Text>
      <View style={styles.rowText}>
        <Text style={styles.name}>
          {contact.name}
          {contact.favorite && ' ⭐'}
        </Text>
        <Text style={styles.muted}>{contact.city}</Text>
      </View>
    </View>
  );
}

export default function App() {
  // The list itself lives in state so we can add to it and reorder it.
  // (Working with arrays in state is covered properly on Day 32.)
  const [contacts, setContacts] = useState(CONTACTS);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortAZ, setSortAZ] = useState(false);

  // Work out WHAT to show before the return: filter, then sort.
  // We never change `contacts` itself here; filter returns a new array, and
  // we copy with [...] before sort because sort() changes arrays in place.
  let visible = onlyFavorites ? contacts.filter((c) => c.favorite) : contacts;
  if (sortAZ) {
    visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
  }

  // Simple lists of plain values work too. Each city appears once, so the city
  // itself makes a fine key.
  const cities = [...new Set(contacts.map((c) => c.city))]; // unique cities

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Day 10: Lists</Text>
        <Text style={styles.subtitle}>
          Showing {visible.length} of {contacts.length} contacts
        </Text>
      </View>

      {/* ScrollView lets the page scroll when the content is taller than the
          screen. It renders EVERY child at once, which is fine for a few dozen
          items. For long lists you'll use FlatList (Day 45). */}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contacts</Text>

          <View style={styles.buttons}>
            <Button
              title={onlyFavorites ? 'Show all' : 'Only ⭐'}
              onPress={() => setOnlyFavorites(!onlyFavorites)}
            />
            <Button title={sortAZ ? 'Original order' : 'Sort A–Z'} onPress={() => setSortAZ(!sortAZ)} />
            {/* New array with the new contact first: the spread from Day 4 */}
            <Button title="+ Add" onPress={() => setContacts([createContact(), ...contacts])} />
          </View>

          {/* The heart of today's lesson: an array of data -> .map() -> an
              array of elements. React renders the array item by item.
              Empty array? Map gives [], which renders nothing, so we show
              a message with a ternary instead. */}
          {visible.length > 0 ? (
            visible.map(renderContact)
          ) : (
            <Text style={styles.muted}>No favorites yet.</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Cities</Text>
          <View style={styles.chips}>
            {/* Inline map with an arrow function. The city string is the key. */}
            {cities.map((city) => (
              <Text key={city} style={styles.chip}>
                📍 {city}
              </Text>
            ))}
          </View>
        </View>

        <GroupedContacts />
        <KeyBugDemo />
      </ScrollView>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f7ff',
  },
  header: {
    backgroundColor: '#4f46e5',
    paddingTop: 64,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#e0e7ff',
    marginTop: 4,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  avatar: {
    fontSize: 28,
  },
  rowText: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
  },
  muted: {
    color: '#888',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#eef2ff',
    color: '#3730a3',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden', // needed for rounded corners on Text in iOS
  },
});
