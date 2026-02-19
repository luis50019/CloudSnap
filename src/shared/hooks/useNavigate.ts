import { useNavigation } from "@react-navigation/native";
import {
  AppNavigation,
  RootStackParamList,
  RouteName,
} from "../types/RootStackParamList";

export const useNavigate = () => {
  const navigate = useNavigation<AppNavigation>();

  const navigateTo = (routeName: RouteName) => {
    navigate.navigate(routeName);
  };

  const navigateToPath = (destinationd: RouteName) => {
    navigate.push(destinationd);
  };

  const navigateWithParam = (destination: RouteName, item: string) => {
    navigate.navigate(destination, { uri: item });
  };
  const resetTo = (routeName: RouteName) => {
    navigate.reset({ index: 0, routes: [{ name: routeName }] });
  };

  return {
    navigateTo,
    navigateToPath,
    resetTo,
    navigateWithParam,
  };
};
