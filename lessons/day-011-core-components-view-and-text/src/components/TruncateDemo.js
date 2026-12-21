import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { cardStyles } from './cardStyles';

// LIMITING TEXT: numberOfLines, ellipsizeMode and adjustsFontSizeToFit.
// Real data is messy: long names, long file names, long descriptions.
// These props keep text from breaking your layout.

const REVIEW =
  'I ordered the travel mug on Monday and it arrived on Wednesday, well packed. ' +
  'It keeps coffee hot for about five hours, the lid does not leak in my bag, ' +
  'and it fits in the car cup holder. The only downside is that the paint ' +
  'scratched a little after a week. Still, great value and I would buy it again.';

const FILE_NAME = 'IMG_2026_12_21_winter_holiday_family_photos_final_v3.jpg';

// ellipsizeMode decides WHERE the "…" goes when text is cut.
// Note: on Android, 'head' and 'middle' only work with numberOfLines={1}.
const MODES = ['head', 'middle', 'tail'];

export default function TruncateDemo() {
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState('middle');

  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.cardTitle}>Long text</Text>

      <Text style={cardStyles.label}>numberOfLines + "Read more"</Text>
      {/* numberOfLines={3} cuts the text after 3 lines and adds "…".
          numberOfLines={0} means "no limit", so toggling between them gives
          us a classic Read more / Show less. */}
      <Text style={styles.review} numberOfLines={expanded ? 0 : 3}>
        {REVIEW}
      </Text>
      <Text style={styles.link} onPress={() => setExpanded(!expanded)}>
        {expanded ? 'Show less' : 'Read more'}
      </Text>

      <Text style={cardStyles.label}>ellipsizeMode: {mode}</Text>
      <View style={styles.fileRow}>
        <Text style={styles.fileIcon}>🖼️</Text>
        {/* flex: 1 lets this Text take the remaining width in the row, so it
            knows where to cut. Without a width limit there's nothing to cut! */}
        <Text style={styles.fileName} numberOfLines={1} ellipsizeMode={mode}>
          {FILE_NAME}
        </Text>
      </View>
      <View style={styles.buttons}>
        {MODES.map((m) => (
          <Button key={m} title={m} onPress={() => setMode(m)} />
        ))}
      </View>
      <Text style={cardStyles.muted}>
        'middle' is great for file names: you still see the start and the extension.
      </Text>

      <Text style={cardStyles.label}>adjustsFontSizeToFit</Text>
      {/* Instead of cutting, shrink the font until it fits on one line.
          Good for big numbers and headlines; bad for paragraphs. */}
      <Text style={styles.headline} numberOfLines={1} adjustsFontSizeToFit>
        A headline that is far too long for one line
      </Text>
      <Text style={styles.headline} numberOfLines={1}>
        A headline that is far too long for one line
      </Text>
      <Text style={cardStyles.muted}>Top: shrinks to fit. Bottom: cut with "…".</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  review: {
    fontSize: 15,
    lineHeight: 22,
  },
  link: {
    color: '#2563eb',
    fontWeight: '600',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#f3f4f6',
    padding: 10,
    borderRadius: 8,
  },
  fileIcon: {
    fontSize: 20,
  },
  fileName: {
    flex: 1,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  headline: {
    fontSize: 32,
    fontWeight: 'bold',
  },
});
