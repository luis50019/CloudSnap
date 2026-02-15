import { StyleSheet } from "react-native";

export const styleFloatingButton = StyleSheet.create({
   fabContainer: {
    position: "absolute",
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  fab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#13daec",
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 999,
    shadowColor: "#13daec",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  fabText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#102022",
  },
})