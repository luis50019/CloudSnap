import { StyleSheet } from "react-native";

export const styleFolderScreen = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f8f8",
  },

  /* Content */
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingBottom: 80,
  },

  /* Illustration */
  illustrationWrapper: {
    width: 260,
    height: 260,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  glow: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: 999,
    backgroundColor: "rgba(19,218,236,0.08)",
  },
  illustrationCard: {
    width: 160,
    height: 160,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(19,218,236,0.15)",
    elevation: 8,
  },

  floatingIconTop: {
    position: "absolute",
    top: 10,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: "rgba(19,218,236,0.2)",
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "12deg" }],
  },
  floatingIconBottom: {
    position: "absolute",
    bottom: 20,
    left: 10,
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "rgba(19,218,236,0.12)",
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-12deg" }],
  },

  /* Text */
  textContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0d1a1b",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    marginTop: 6,
    maxWidth: 280,
  },

  /* CTA */
  ctaButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#13daec",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: "#13daec",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  ctaText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0d1a1b",
  },

  /* Bottom Hint */
  bottomHint: {
    position: "absolute",
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: "center",
    opacity: 0.5,
  },
  bottomBar: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#cbd5e1",
  },
});
