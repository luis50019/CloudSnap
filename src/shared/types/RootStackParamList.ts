import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type RootStackParamList = {
  Home: undefined;
  ImagePreview: undefined;
  Camara: undefined;
  Folder: undefined;
  Login: undefined;
  Register: undefined;
};

export type AppNavigation = NativeStackNavigationProp<RootStackParamList>;
export type RouteName = keyof RootStackParamList;

