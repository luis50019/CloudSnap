import { StyleSheet } from "react-native";

export const styleCardFolder = StyleSheet.create({
  folderCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },

  folderIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "rgba(19,218,236,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  folderName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0d1a1b",
  },
  folderCount: {
    fontSize: 14,
    color: "#4c939a",
    marginTop: 2,
  },
})