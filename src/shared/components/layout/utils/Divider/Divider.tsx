import { View, Text, StyleSheet } from 'react-native'

export function Divider() {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.text}>O CONTINUA CON</Text>
      <View style={styles.line} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 28,
  },
  line: { flex: 1, height: 1, backgroundColor: '#e5e7eb' },
  text: { marginHorizontal: 12, fontSize: 12, color: '#9ca3af' },
})
