import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeFoldersScreen from "../../screens/HomeScreen/HomeFolderScreen";
import FolderScreen from "../../screens/FolderScreen/FolderScreen";
import ImagePreviewScreen from "../../screens/ImagePreview/ImagePreview";

const Stack = createNativeStackNavigator();
function CloudSnapStack() {
  return (<Stack.Navigator 
  screenOptions={{
    headerShown: false,
  }}>
    <Stack.Screen name="Home" component={HomeFoldersScreen} />
    <Stack.Screen  name="Folder" component={FolderScreen} />
    <Stack.Screen  name="ImagePreview" component={ImagePreviewScreen} />
  </Stack.Navigator>);
}

export default CloudSnapStack;