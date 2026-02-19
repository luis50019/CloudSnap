import {
  View,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useNavigate } from "../../shared/hooks/useNavigate";
import { IPhotos } from "../../cloudSnap/hooks/usePhotos.ts";

const { width } = Dimensions.get("window");
const GAP = 4;
const NUM_COLUMNS = 3;
const ITEM_SIZE = (width - GAP * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

interface Props {
  images: IPhotos[];
}

export default function FolderImage({ images }: Props) {
  const navigation = useNavigation();
  const { navigateTo } = useNavigate();
  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        numColumns={NUM_COLUMNS}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <Pressable
            onPress={() =>
              navigation.navigate("ImagePreview", { images: images, index })
            }
            style={styles.item}
          >
            <Image source={{ uri: item.image_url }} style={styles.image} />
          </Pressable>
        )}
      />
      <Pressable onPress={() => navigateTo("Camara")} style={styles.fab}>
        <MaterialIcons name="photo-camera" size={28} color="#000" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f8f8",
  },
  list: {
    padding: GAP,
    paddingBottom: 120,
  },
  item: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    margin: GAP / 2,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#e5e7eb",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#13daec",
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
  },
});
