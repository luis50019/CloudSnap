import { SafeAreaView } from "react-native-safe-area-context";
import { styleFolderScreen } from "./FolderScreen.style";
import HeaderFolder from "../../shared/components/layout/headers/headerFolder/HeaderFolder";
import FolderEmpty from "./FolderEmpty";
import FolderImage from "./FolderImage";
const images = [
  "https://picsum.photos/300?1",
  "https://picsum.photos/300?2",
  "https://picsum.photos/300?3",
  "https://picsum.photos/300?4",
  "https://picsum.photos/300?5",
  "https://picsum.photos/300?6",
  "https://picsum.photos/300?7",
  "https://picsum.photos/300?8",
  "https://picsum.photos/300?9",
];
export default function FolderScreen() {
  return (
    <SafeAreaView style={styleFolderScreen.container}>
      <HeaderFolder totalPhotos={images.length} title="Teoria de investigacion"/>
      {
        images.length == 0 ? (
          <>
            <FolderEmpty />
          </>
        ) : (
          <FolderImage images={images}/>
        )

      }
    </SafeAreaView>
  );
}
