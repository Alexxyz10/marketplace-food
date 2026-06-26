import { PropsWithChildren, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function Collapsible({ children, title }: PropsWithChildren<{ title: string }>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable style={styles.heading} onPress={() => setIsOpen(!isOpen)}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.arrow}>{isOpen ? '▼' : '▶'}</Text>
      </Pressable>
      {isOpen && <View style={styles.content}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 10, borderWidth: 1, borderColor: '#eee', borderRadius: 6, overflow: 'hidden' },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, backgroundColor: '#f8f9fa' },
  title: { fontWeight: 'bold', fontSize: 16, color: '#333' },
  arrow: { fontSize: 12, color: '#666' },
  content: { padding: 12, backgroundColor: '#fff' },
});