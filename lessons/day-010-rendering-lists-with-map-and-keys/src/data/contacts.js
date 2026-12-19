// Our list data lives in its own module (Day 6: import and export).
// Every item has an `id`: a stable, unique value we can use as a React key.
// Real apps usually get ids from a database or API.

export const CONTACTS = [
  { id: 'c1', name: 'Ada', city: 'London', emoji: '👩‍💻', favorite: true },
  { id: 'c2', name: 'Grace', city: 'New York', emoji: '👩‍🔬', favorite: false },
  { id: 'c3', name: 'Linus', city: 'Helsinki', emoji: '🐧', favorite: true },
  { id: 'c4', name: 'Alan', city: 'London', emoji: '🧠', favorite: false },
  { id: 'c5', name: 'Margaret', city: 'Boston', emoji: '🚀', favorite: true },
  { id: 'c6', name: 'Guido', city: 'Amsterdam', emoji: '🐍', favorite: false },
];

const NEW_PEOPLE = [
  { name: 'Katherine', city: 'Hampton', emoji: '🛰️' },
  { name: 'Tim', city: 'Geneva', emoji: '🌐' },
  { name: 'Hedy', city: 'Vienna', emoji: '📡' },
  { name: 'Dennis', city: 'Bronxville', emoji: '⌨️' },
];

// A counter that only goes up, so every new contact gets a NEW id.
// The id is created ONCE, together with the data, never during rendering.
let nextId = CONTACTS.length + 1;

export function createContact() {
  const person = NEW_PEOPLE[(nextId - 1) % NEW_PEOPLE.length];
  const id = `c${nextId}`;
  nextId += 1;
  return { ...person, id, favorite: false };
}
