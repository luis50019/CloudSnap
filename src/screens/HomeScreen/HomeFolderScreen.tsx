import { SafeAreaView } from "react-native-safe-area-context";
import { stylesHomeFolder } from "./HomeFolderScreen.style";
import HeaderTittle from "../../shared/components/layout/headers/headerTitle/HeaderTitle";
import ListFolders from "../../shared/components/layout/lists/listsFolders/ListFolders";
import FloatingButton from "../../shared/components/ui/Bottons/floatingButton/FloatingButton";
import ModalFolder from "../../shared/components/layout/Modals/ModalFolder/ModalFolder";
import { useState } from "react";
import { useFolder } from "../../cloudSnap/hooks/useFolders";
import { useContextCloudSnap } from "../../core/context/ContextCloudSnap";

export default function HomeFoldersScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [folderName, setFolderName] = useState("");
  const { createFolder } = useFolder();
  const { folders } = useContextCloudSnap();

  return (
    <SafeAreaView style={stylesHomeFolder.container}>
      <HeaderTittle title="Carpetas" subtitle="Organiza tu recuerdos" />
      <ListFolders folders={folders} />
      <FloatingButton handlerClick={() => setModalVisible(true)} />
      <ModalFolder
        handleCreateFolder={createFolder}
        folderName={folderName}
        setFolderName={setFolderName}
        setModalVisible={setModalVisible}
        modalVisible={modalVisible}
      />
    </SafeAreaView>
  );
}
