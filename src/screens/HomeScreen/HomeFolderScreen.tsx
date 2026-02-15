import { SafeAreaView } from "react-native-safe-area-context";
import { stylesHomeFolder } from "./HomeFolderScreen.style";
import HeaderTittle from "../../shared/components/layout/headers/headerTitle/HeaderTitle";
import ListFolders from "../../shared/components/layout/lists/listsFolders/ListFolders";
import FloatingButton from "../../shared/components/ui/Bottons/floatingButton/FloatingButton";

export default function HomeFoldersScreen() {
  return (
    <SafeAreaView style={stylesHomeFolder.container}>
      
      <HeaderTittle title="Carpetas" subtitle="Organiza tu recuerdos"/>
      <ListFolders/>
      <FloatingButton/>
    </SafeAreaView>
  );
}
