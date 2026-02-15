import { StyleSheet } from "react-native";

export const styleHeaderFolder = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  titleContainer: {
    flex: 1,
    alignItems: "center",
  },

  topTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0d1a1b",
  },

  photoCount: {
    fontSize: 13,
    marginTop: 2,
    color: "#4c939a",
    fontWeight: "500",
  },
});
