import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { styleFloatingButton } from "./FloatingButton.style";

interface Props {
  handlerClick: () => void;
}

function FloatingButton({ handlerClick }: Props) {
  return (<View style={styleFloatingButton.fabContainer}>
    <Pressable onPress={handlerClick} style={styleFloatingButton.fab}>
      <MaterialIcons name="add" size={24} color="#102022" />
      <Text style={styleFloatingButton.fabText}>New Folder</Text>
    </Pressable>
  </View>);
}

export default FloatingButton;