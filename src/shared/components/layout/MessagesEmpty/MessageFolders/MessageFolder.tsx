import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

function MessageFolder() {
  return (
      <View style={styleListFolder.emptyContainer}>
        <View style={styleListFolder.iconContainer}>
          <MaterialIcons name="folder-open" size={64} color="#13daec" />
        </View>

        <Text style={styleListFolder.emptyTitle}>
          No tienes carpetas
        </Text>

        <Text style={styleListFolder.emptySubtitle}>
          Crea una carpeta para empezar a guardar tu imagenes
        </Text>
      </View>
    );

}

export const styleListFolder = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    marginTop: 80,
  },

  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(19, 218, 236, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 8,
    textAlign: "center",
  },

  emptySubtitle: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 20,
  },
});

export default MessageFolder;