import { MaterialIcons } from "@expo/vector-icons";
import { FlatList, Pressable, Text, View } from "react-native";
import { styleListFolder } from "./ListFolder.style";
import CardFolder from "../../../ui/card/cardFolder/CardFolder";
interface Folder {
  id: string;
  name: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  photos: number;
}
const folders: Folder[] = [
  { id: "1", name: "Vacations", icon: "folder", photos: 420 },
  { id: "2", name: "Family", icon: "family-restroom", photos: 1205 },
  { id: "3", name: "Nature", icon: "forest", photos: 86 },
  { id: "4", name: "Work", icon: "work", photos: 12 },
  { id: "5", name: "Pets", icon: "pets", photos: 324 },
  { id: "6", name: "Food", icon: "restaurant", photos: 156 },
];

function ListFolders() {
  return (<FlatList
        data={folders}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styleListFolder.columnWrapper}
        contentContainerStyle={styleListFolder.listContent}
        renderItem={({ item }) => (
          <CardFolder key={item.id} countPhotos={item.photos} icon={item.icon} name={item.name} />
        )}
      />);
}

export default ListFolders;