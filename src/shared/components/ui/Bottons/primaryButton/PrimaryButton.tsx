import { Pressable, Text, StyleSheet } from 'react-native'

interface Props {
  title: string
  onPress: () => void
}

export function PrimaryButton({ title, onPress }: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#13daec',
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  text: { color: '#fff', fontSize: 16, fontWeight: '600' },
})
