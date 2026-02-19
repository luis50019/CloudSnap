import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { styleCardFolder } from "./CardFolder.style";
import { useNavigate } from "../../../../hooks/useNavigate";
import { useContextCloudSnap } from "../../../../../core/context/ContextCloudSnap.tsx";

interface Props {
  name: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  countPhotos: number;
  id_folder: string;
}

function CardFolder({ name, icon, countPhotos, id_folder }: Props) {
  const { navigateToPath } = useNavigate();
  const { changeFolder } = useContextCloudSnap();

  const handlerClick = () => {
    console.log("id_folder" + id_folder);
    changeFolder(id_folder, name, countPhotos);
    navigateToPath("Folder");
  };

  return (
    <Pressable
      onPress={() => handlerClick()}
      style={styleCardFolder.folderCard}
    >
      <View style={styleCardFolder.folderIcon}>
        <MaterialIcons name={icon} size={28} color="#13daec" />
      </View>

      <View>
        <Text style={styleCardFolder.folderName}>{name}</Text>
        <Text style={styleCardFolder.folderCount}>
          {countPhotos.toLocaleString()} photos
        </Text>
      </View>
    </Pressable>
  );
}

export default CardFolder;

