import { View, TextInput, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { Control, Controller } from 'react-hook-form'

type MaterialIconName = keyof typeof MaterialIcons.glyphMap

interface PropsInputIcon {
  nameIcon: MaterialIconName
  placeholder: string
  secure?: boolean
  control: Control<any>
  name: string
  rules?: object
}

export function AuthInput({
  nameIcon,
  placeholder,
  secure = false,
  control,
  name,
  rules,
}: PropsInputIcon) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, onBlur, value } }) => (
        <View style={styles.container}>
          <MaterialIcons name={nameIcon} size={20} color="#9ca3af" />
          <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="#9ca3af"
            secureTextEntry={secure}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value ?? ''}
          />
        </View>
      )}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#111',
  },
})
