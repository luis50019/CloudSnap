import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeFoldersScreen from "../../screens/HomeScreen/HomeFolderScreen";
import FolderScreen from "../../screens/FolderScreen/FolderScreen";
import ImagePreviewScreen from "../../screens/ImagePreview/ImagePreview";
import CameraScreen from "../../screens/camarScreen/CamaraScreen";
import { CloudSnapProvider } from "../../core/context/CloudSnap.provider"; 

const Stack = createNativeStackNavigator();
function CloudSnapStack() {
  return (<CloudSnapProvider>
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Home" component={HomeFoldersScreen} />
      <Stack.Screen name="Folder" component={FolderScreen} />
      <Stack.Screen name="ImagePreview" component={ImagePreviewScreen} />
      <Stack.Screen name="Camara" component={CameraScreen} />
    </Stack.Navigator>
  </CloudSnapProvider>);
}

export default CloudSnapStack;