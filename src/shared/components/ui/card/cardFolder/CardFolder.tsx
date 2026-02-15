import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { styleCardFolder } from "./CardFolder.style";
import { useNavigate } from "../../../../hooks/useNavigate";

interface Props {
  name: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  countPhotos: number;
}

function CardFolder({name, icon, countPhotos} : Props) {
  const { navigateToPath } = useNavigate();
  
  return (<Pressable onPress={()=>navigateToPath("Folder")} style={styleCardFolder.folderCard}>
    <View style={styleCardFolder.folderIcon}>
      <MaterialIcons name={icon} size={28} color="#13daec" />
    </View>

    <View>
      <Text style={styleCardFolder.folderName}>{name}</Text>
      <Text style={styleCardFolder.folderCount}>
        {countPhotos.toLocaleString()} photos
      </Text>
    </View>
  </Pressable>);
}

export default CardFolder;