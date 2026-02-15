import { View, Image, StyleSheet, Pressable, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useState } from "react";

export default function ImagePreviewScreen() {
  const { params } = useRoute<any>();
  const navigation = useNavigation();

  const { images, index } = params;
  const [currentIndex, setCurrentIndex] = useState(index);

  const goNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: images[currentIndex] }}
        style={styles.image}
        resizeMode="contain"
      />

      {/* ❌ Cerrar */}
      <Pressable style={styles.closeButton} onPress={() => navigation.goBack()}>
        <MaterialIcons name="close" size={28} color="#fff" />
      </Pressable>

      {/* ⬅️ ➡️ Controles inferiores */}
      <View style={styles.controls}>
        <Pressable onPress={goPrev} disabled={currentIndex === 0}>
          <MaterialIcons
            name="arrow-back-ios"
            size={28}
            color={currentIndex === 0 ? "#555" : "#fff"}
          />
        </Pressable>

        <Text style={styles.counter}>
          {currentIndex + 1} / {images.length}
        </Text>

        <Pressable
          onPress={goNext}
          disabled={currentIndex === images.length - 1}
        >
          <MaterialIcons
            name="arrow-forward-ios"
            size={28}
            color={
              currentIndex === images.length - 1 ? "#555" : "#fff"
            }
          />
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 20,
    padding: 8,
  },
  controls: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  counter: {
    color: "#fff",
    fontSize: 14,
    opacity: 0.8,
  },
});
