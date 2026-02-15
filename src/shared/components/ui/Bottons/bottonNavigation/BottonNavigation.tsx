import { Pressable, Text, View, StyleSheet } from 'react-native'
import { useNavigate } from '../../../../hooks/useNavigate'
import { RouteName } from '../../../../types/RootStackParamList'

interface Props {
  to: RouteName
  message: string
  link: string
}

function BottonNavigation({ to, message, link }: Props) {
  const { navigateTo } = useNavigate()

  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>

      <Pressable onPress={() => navigateTo(to)}>
        {({ pressed }) => (
          <Text
            style={[
              styles.link,
              pressed && styles.linkPressed,
            ]}
          >
            {link}
          </Text>
        )}
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  message: {
    fontSize: 14,
    color: '#6b7280',
    marginRight: 6,
  },
  link: {
    fontSize: 14,
    fontWeight: '700',
    color: '#13daec',
  },
  linkPressed: {
    opacity: 0.6,
  },
})


export default BottonNavigation
