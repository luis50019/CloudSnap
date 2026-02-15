import { useForm } from "react-hook-form";
import { useAuthStore } from "../store/store";
import { Alert } from "react-native";
import { signIn, signUp } from "../service/auth.service"; 
import { RegisterType } from "../types/RegisterType";

export const useRegister = () => {
  const { control, formState, handleSubmit } = useForm<RegisterType>({});
  const { setSession} = useAuthStore();

  const onSubmit = async (data: RegisterType) => {
    try {
      console.log(data);
      const response = await signUp(data.email, data.password);
      console.log(response);
      setSession(response.session!, response.user!);
    } catch (error) {
      console.log("error"+error);
      Alert.alert("Error", "Error al iniciar sesion");
    }
  }

  return { control, formState, handleSubmit, onSubmit, }
}