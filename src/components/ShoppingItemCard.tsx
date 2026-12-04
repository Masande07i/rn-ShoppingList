
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ShoppingItem } from "../types/shoppingItem";
import { colors, spacing } from "../styles/theme";

type ShoppingItemCardProps = {
  item: ShoppingItem;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function ShoppingItemCard({
  item,
  onToggle,
  onEdit,
  onDelete,
}: ShoppingItemCardProps) {
  return (
    <View
      style={[
        styles.card,
        item.purchased && styles.purchasedCard,
      ]}
    >
      <Pressable
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{
          checked: item.purchased,
        }}
        accessibilityLabel={`${item.name}, quantity ${item.quantity}`}
        accessibilityHint="Double tap to change purchased status"
        style={({ pressed }) => [
          styles.checkbox,
          item.purchased && styles.checked,
          pressed && styles.pressed,
        ]}
      >
        {item.purchased && (
          <Ionicons
            name="checkmark"
            size={18}
            color={colors.black}
          />
        )}
      </Pressable>

      <View style={styles.content}>
        <Text
          style={[
            styles.name,
            item.purchased && styles.purchasedText,
          ]}
          accessibilityRole="text"
        >
          {item.name}
        </Text>

        <Text style={styles.quantity}>
          Quantity: {item.quantity}
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onEdit}
          accessibilityRole="button"
          accessibilityLabel={`Edit ${item.name}`}
          accessibilityHint="Opens the edit item form"
          style={({ pressed }) => [
            styles.actionButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            name="create-outline"
            size={21}
            color={colors.primaryLight}
          />
        </Pressable>

        <Pressable
          onPress={onDelete}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${item.name}`}
          accessibilityHint="Removes this item from your shopping list"
          style={({ pressed }) => [
            styles.actionButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            name="trash-outline"
            size={21}
            color={colors.error}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: "row",
    alignItems: "center",
  },

  purchasedCard: {
    opacity: 0.65,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  checked: {
    backgroundColor: colors.primary,
  },

  content: {
    flex: 1,
    marginLeft: spacing.md,
  },

  name: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "600",
  },

  purchasedText: {
    textDecorationLine: "line-through",
  },

  quantity: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: spacing.xs,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginLeft: spacing.sm,
  },

  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },

  pressed: {
    opacity: 0.6,
  },
});
