// components/AuthHeader.tsx
import { View, Text, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

export function AuthHeader({
  title,
  subtitle,
}: {
  title: string
  subtitle: string
}) {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <MaterialIcons name="photo-camera" size={32} color="#13daec" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginBottom: 32 },
  icon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#13daec22',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#6b7280', marginTop: 6 },
})
