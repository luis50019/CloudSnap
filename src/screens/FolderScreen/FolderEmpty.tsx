import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { styleFolderScreen } from "./FolderScreen.style";

function FolderEmpty() {
  return ( <View style={styleFolderScreen.content}>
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
            <MaterialIcons
              name="image"
              size={22}
              color="rgba(19,218,236,0.6)"
            />
          </View>
        </View>
        <View style={styleFolderScreen.textContainer}>
          <Text style={styleFolderScreen.title}>No photos yet</Text>
          <Text style={styleFolderScreen.subtitle}>
            Start capturing memories for your new adventure today.
          </Text>
        </View>
        <Pressable style={styleFolderScreen.ctaButton}>
          <MaterialIcons name="camera-alt" size={24} color="#0d1a1b" />
          <Text style={styleFolderScreen.ctaText}>Take Photo</Text>
        </Pressable>
      </View> );
}

export default FolderEmpty;