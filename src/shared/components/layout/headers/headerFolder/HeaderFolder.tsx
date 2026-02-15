import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { styleHeaderFolder } from "./HeaderFolder.style";
import { useNavigate } from "../../../../hooks/useNavigate";

interface Props {
  title: string;
  totalPhotos?: number;
}

function HeaderFolder({ title, totalPhotos = 0 }: Props) {
  const { resetTo } = useNavigate();

  return (
    <View style={styleHeaderFolder.topBar}>
      <Pressable
        onPress={() => resetTo("Home")}
        style={styleHeaderFolder.backButton}
      >
        <MaterialIcons name="arrow-back" size={24} color="#13daec" />
      </Pressable>

      <View style={styleHeaderFolder.titleContainer}>
        <Text style={styleHeaderFolder.topTitle} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styleHeaderFolder.photoCount}>
          {totalPhotos} {totalPhotos === 1 ? "photo" : "photos"}
        </Text>
      </View>

      <View style={{ width: 40 }} />
    </View>
  );
}

export default HeaderFolder;
