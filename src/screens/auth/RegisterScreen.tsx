// screens/auth/RegisterScreen.tsx
import { View, StyleSheet, ScrollView } from 'react-native'
import { AuthHeader } from '../../shared/components/layout/headers/authHeader/AuthHeader'
import { AuthInput } from '../../shared/components/form/authInput/AuthInput'
import { PrimaryButton } from '../../shared/components/ui/Bottons/primaryButton/PrimaryButton'
import { Divider } from '../../shared/components/layout/utils/Divider/Divider'
import { SocialButton } from '../../shared/components/ui/Bottons/socialButton/SocialButton'
import BottonNavigation from '../../shared/components/ui/Bottons/bottonNavigation/BottonNavigation'
import { useRegister } from '../../auth/hooks/useRegister'

export default function RegisterScreen() {
  const { control,formState,handleSubmit,onSubmit } = useRegister();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AuthHeader
        title="Crear Cuenta"
        subtitle="CloudSnap guarda tus recuerdos en la nube."
      />

      <View style={styles.form}>

        <AuthInput
          name="email"
          nameIcon="mail"
          placeholder="Correo electrónico"
          control={control}
          rules={{
            required: 'El correo es requerido',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Correo invalido',
            },
          }}
        />

        <AuthInput
          name="password"
          nameIcon="lock"
          placeholder="Contraseña"
          secure
          control={control}
          rules={{ required: 'La contraseña es requerida', minLength: 6 }}
        />
        <PrimaryButton
          title="Crear Cuenta"
          onPress={handleSubmit(onSubmit)}
        />
      </View>

      <Divider />
      <BottonNavigation
        message="Ya tienes una cuenta?"
        link="Inicar sesión"
        to="Login"
      />

    </ScrollView>
  )
}
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  form: {
    gap: 16,
    marginTop: 16,
  },
  socials: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
})
