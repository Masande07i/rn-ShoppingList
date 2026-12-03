import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing } from "../styles/theme";

type FeedbackMessageProps = {
  message: string;
  type?: "success" | "error";
};

export default function FeedbackMessage({
  message,
  type = "success",
}: FeedbackMessageProps) {
  const isError = type === "error";

  return (
    <View
      style={[
        styles.container,
        isError ? styles.errorContainer : styles.successContainer,
      ]}
    >
      <Ionicons
        name={isError ? "alert-circle-outline" : "checkmark-circle-outline"}
        size={20}
        color={isError ? colors.error : colors.success}
      />

      <Text
        style={[
          styles.text,
          isError ? styles.errorText : styles.successText,
        ]}
      >
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },

  successContainer: {
    backgroundColor: "rgba(127, 166, 80, 0.12)",
    borderColor: colors.success,
  },

  errorContainer: {
    backgroundColor: "rgba(224, 82, 82, 0.12)",
    borderColor: colors.error,
  },

  text: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
  },

  successText: {
    color: colors.success,
  },

  errorText: {
    color: colors.error,
  },
});