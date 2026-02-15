// screens/LoginScreen.tsx
import { View, StyleSheet, Pressable, Text } from 'react-native'
import { AuthHeader } from '../../shared/components/layout/headers/authHeader/AuthHeader'
import { AuthInput } from '../../shared/components/form/authInput/AuthInput'
import { PrimaryButton } from '../../shared/components/ui/Bottons/primaryButton/PrimaryButton'
import { Divider } from '../../shared/components/layout/utils/Divider/Divider'
import { useLogin } from '../../auth/hooks/useLogin'
import BottonNavigation from '../../shared/components/ui/Bottons/bottonNavigation/BottonNavigation'

export default function LoginScreen() {
  const { control, formState, onSubmit, handleSubmit } = useLogin();
  return (
    <View style={styles.container}>
      <AuthHeader
        title="Bienvenido de nuevo"
        subtitle="Organiza tus recuerdos en CloudSnap"
      />
      <AuthInput secure={false} control={control} name='email' nameIcon="email" placeholder="Correo electronico" />
      <AuthInput secure={true} control={control} name='password' nameIcon="lock" placeholder='Contraseña' />
      <PrimaryButton onPress={handleSubmit(onSubmit)} title="Inicar sesión" />
      <Divider />
      <BottonNavigation
        message="Aun no tienes una cuenta?"
        link="Crear cuenta"
        to="Register"
      />

    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  socials: { flexDirection: 'row', gap: 12 },
})
