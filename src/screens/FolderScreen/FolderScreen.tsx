import { SafeAreaView } from "react-native-safe-area-context";
import { styleFolderScreen } from "./FolderScreen.style";
import { usePhotos } from "../../cloudSnap/hooks/usePhotos.ts";
import HeaderFolder from "../../shared/components/layout/headers/headerFolder/HeaderFolder";
import FolderEmpty from "./FolderEmpty";
import FolderImage from "./FolderImage";

import { useContextCloudSnap } from "../../core/context/ContextCloudSnap.tsx";

export default function FolderScreen() {
  const { folder } = useContextCloudSnap();
  const { images } = usePhotos();

  return (
    <SafeAreaView style={styleFolderScreen.container}>
      <HeaderFolder totalPhotos={images.length} title={folder.name_folder} />
      {images?.length == 0 ? (
        <>
          <FolderEmpty />
        </>
      ) : (
        <FolderImage images={images} />
      )}
    </SafeAreaView>
  );
}
