// Day 23: The children prop and composition
import React from 'react';
import { SafeAreaView, ScrollView, Text, StyleSheet } from 'react-native';
import Panel from './src/components/Panel';
import Row from './src/components/Row';
import Tag from './src/components/Tag';

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Day 23: Children</Text>

        {/* Plain text as children */}
        <Panel title="Welcome">
          <Text>Anything between the tags becomes props.children.</Text>
        </Panel>

        {/* Several elements, with composition of other components */}
        <Panel title="Skills">
          <Row>
            <Tag>React</Tag>
            <Tag>Expo</Tag>
            <Tag>Flexbox</Tag>
          </Row>
        </Panel>

        {/* Panels can contain Panels */}
        <Panel title="Outer">
          <Text>Nested content:</Text>
          <Panel title="Inner">
            <Text>Composition lets you build big UIs from small pieces.</Text>
          </Panel>
        </Panel>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 20, gap: 14 },
  title: { fontSize: 22, fontWeight: '700' },
});
