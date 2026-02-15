import { Pressable, Text, StyleSheet } from 'react-native'
import { FontAwesome } from '@expo/vector-icons'
type FontAwesomeIcon = keyof typeof FontAwesome.glyphMap;
interface SocialButtonProps {
  icon: FontAwesomeIcon;
  title: string;
  onPress: () => void;
}

export function SocialButton({ icon, title, onPress }: SocialButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <FontAwesome name={icon} size={18} />
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    height: 52,
    borderRadius: 12,
    gap: 10,
  },
  text: { fontSize: 14, fontWeight: '500' },
})
