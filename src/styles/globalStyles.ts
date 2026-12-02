import { StyleSheet } from "react-native";
import { colors, spacing } from "./theme";

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
    padding: spacing.xl,
  },

  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },

  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    marginTop: spacing.sm,
  },

  section: {
    marginTop: spacing.xxl,
  },
});