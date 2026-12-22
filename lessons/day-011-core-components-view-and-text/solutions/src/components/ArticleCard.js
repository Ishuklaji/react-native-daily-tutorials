// Day 11 · Exercise 1 solution: article preview card with truncation.
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const TITLE =
  'How a 19th-century mathematician wrote the first computer program, a century before computers existed';
const BODY =
  'In 1843, Ada Lovelace translated an article about Charles Babbage’s Analytical Engine and added her own notes, which ended up three times longer than the article. In Note G she described a step-by-step method for the engine to calculate Bernoulli numbers. Many people call this the first published computer program. She also guessed that such machines could one day work with music and pictures, not just numbers.';

export default function ArticleCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.card}>
      {/* numberOfLines cuts the text and adds "…" */}
      <Text style={styles.title} numberOfLines={2}>
        {TITLE}
      </Text>

      {/* Nested Text: the inner Text inherits the outer style and adds bold */}
      <Text style={styles.byline}>
        by <Text style={styles.author}>Ada Lovelace</Text> · 5 min read
      </Text>

      {/* A View with a height and a color works as a divider */}
      <View style={styles.divider} />

      {/* undefined means "no limit" */}
      <Text style={styles.body} numberOfLines={expanded ? undefined : 3}>
        {BODY}
      </Text>

      {/* Text has onPress too: good for small inline links */}
      <Text style={styles.link} onPress={() => setExpanded(!expanded)}>
        {expanded ? 'Show less' : 'Read more'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, gap: 8 },
  title: { fontSize: 20, fontWeight: 'bold', lineHeight: 26 },
  byline: { color: '#6b7280' },
  author: { fontWeight: 'bold', color: '#111' },
  divider: { height: 1, backgroundColor: '#e5e7eb' },
  body: { fontSize: 16, lineHeight: 22, color: '#333' },
  link: { color: '#2563eb', fontWeight: '600' },
});
