import { Fragment } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CONTACTS } from '../data/contacts';

// NESTED LISTS: a list of groups, and each group has its own list.
// (This card always shows the starting contacts. Passing the live list
// in from App is a job for props, Day 22.)

// Group contacts by city with reduce (Day 5):
// { London: [Ada, Alan], 'New York': [Grace], ... }
function groupByCity(contacts) {
  return contacts.reduce((groups, contact) => {
    const list = groups[contact.city] ?? [];
    return { ...groups, [contact.city]: [...list, contact] };
  }, {});
}

export default function GroupedContacts() {
  const groups = groupByCity(CONTACTS);
  // Object.entries turns the object into an array of [city, people] pairs,
  // which we can .map() over.
  const entries = Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Grouped by city</Text>

      {entries.map(([city, people]) => (
        // Each group returns TWO siblings (a heading and a list) without an
        // extra wrapper View. The short <>...</> fragment syntax can't take
        // a key, so we use the long form: <Fragment key={...}>.
        <Fragment key={city}>
          <Text style={styles.heading}>
            {city} ({people.length})
          </Text>

          {/* Inner map. Keys only need to be unique among SIBLINGS, so it
              would be fine for two different groups to reuse the same key.
              Here contact ids are unique everywhere anyway. */}
          {people.map((person) => (
            <Text key={person.id} style={styles.person}>
              {person.emoji} {person.name}
            </Text>
          ))}
        </Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  heading: {
    marginTop: 8,
    fontWeight: '700',
    color: '#4f46e5',
  },
  person: {
    paddingLeft: 12,
  },
});
