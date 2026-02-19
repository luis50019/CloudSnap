import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { styleFolderScreen } from "./FolderScreen.style";
import { useNavigate } from "../../shared/hooks/useNavigate.ts";

function FolderEmpty() {
  const { navigateTo } = useNavigate();

  return (
    <View style={styleFolderScreen.content}>
      {/* Illustration */}
      <View style={styleFolderScreen.illustrationWrapper}>
        <View style={styleFolderScreen.glow} />

        <View style={styleFolderScreen.illustrationCard}>
          <MaterialIcons
            name="photo-library"
            size={72}
            color="rgba(19,218,236,0.4)"
          />
        </View>

        {/* Floating Icons */}
        <View style={styleFolderScreen.floatingIconTop}>
          <MaterialIcons name="add-a-photo" size={28} color="#13daec" />
        </View>

        <View style={styleFolderScreen.floatingIconBottom}>
          <MaterialIcons name="image" size={22} color="rgba(19,218,236,0.6)" />
        </View>
      </View>
      <View style={styleFolderScreen.textContainer}>
        <Text style={styleFolderScreen.title}>Sin fotos</Text>
      </View>
      <Pressable
        onPress={() => navigateTo("Camara")}
        style={styleFolderScreen.ctaButton}
      >
        <MaterialIcons name="camera-alt" size={24} color="#0d1a1b" />
        <Text style={styleFolderScreen.ctaText}>Tomar foto</Text>
      </Pressable>
    </View>
  );
}

export default FolderEmpty;

