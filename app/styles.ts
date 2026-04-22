import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");

export const COLORS = {
  bg: "#0A0E1A",
  bgCard: "#111827",
  bgInput: "#1C2333",
  primary: "#3B82F6",
  primaryDark: "#1D4ED8",
  accent: "#60A5FA",
  pink: "#EC4899",
  green: "#10B981",
  red: "#EF4444",
  orange: "#F59E0B",
  text: "#F1F5F9",
  textSub: "#94A3B8",
  textMuted: "#475569",
  border: "#1E293B",
  borderActive: "#3B82F6",
  white: "#FFFFFF",
};

export const FONTS = {
  regular: "System",
  bold: "System",
};

export const screenWidth = width;
export const screenHeight = height;

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  input: {
    backgroundColor: COLORS.bgInput,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: 14,
  },
  inputFocused: {
    borderColor: COLORS.borderActive,
  },
  label: {
    color: COLORS.textSub,
    fontSize: 13,
    marginBottom: 6,
    fontWeight: "500",
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 8,
  },
  btnPrimaryText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  btnOutline: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
  },
  btnOutlineText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "600",
  },
  btnGreen: {
    backgroundColor: COLORS.green,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  btnRed: {
    backgroundColor: COLORS.red,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: COLORS.textSub,
    fontSize: 15,
    lineHeight: 22,
  },
});
