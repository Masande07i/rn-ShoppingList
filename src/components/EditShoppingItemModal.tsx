
import { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AppButton from "../components/AppButton";
import AppInput from "../components/AppInput";
import { ShoppingItem } from "../types/shoppingItem";
import {
  validateItemName,
  validateQuantity,
} from "../utils/validation";
import { colors, spacing } from "../styles/theme";

type EditShoppingItemModalProps = {
  visible: boolean;
  item: ShoppingItem | null;
  onClose: () => void;
  onSave: (item: ShoppingItem) => void;
};

export default function EditShoppingItemModal({
  visible,
  item,
  onClose,
  onSave,
}: EditShoppingItemModalProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const [nameError, setNameError] = useState<string | null>(
    null
  );

  const [quantityError, setQuantityError] =
    useState<string | null>(null);

  useEffect(() => {
    if (item) {
      setName(item.name);
      setQuantity(String(item.quantity));
      setNameError(null);
      setQuantityError(null);
    }
  }, [item]);

  const handleSave = () => {
    if (!item) {
      return;
    }

    const itemNameError = validateItemName(name);
    const itemQuantityError = validateQuantity(quantity);

    setNameError(itemNameError);
    setQuantityError(itemQuantityError);

    if (itemNameError || itemQuantityError) {
      return;
    }

    const updatedItem: ShoppingItem = {
      ...item,
      name: name.trim(),
      quantity: Number(quantity),
    };

    onSave(updatedItem);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      accessibilityViewIsModal
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text
              style={styles.title}
              accessibilityRole="header"
            >
              Edit Item
            </Text>

            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close edit item dialog"
              accessibilityHint="Closes the edit form without saving changes"
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.closeText}>×</Text>
            </Pressable>
          </View>

          <AppInput
            label="Item name"
            placeholder="e.g. Milk"
            value={name}
            onChangeText={setName}
            error={nameError ?? undefined}
          />

          <AppInput
            label="Quantity"
            placeholder="e.g. 2"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
            error={quantityError ?? undefined}
          />

          <AppButton
            title="Save Changes"
            icon="checkmark"
            onPress={handleSave}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },

  modal: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: spacing.xl,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.xl,
  },

  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },

  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },

  closeText: {
    color: colors.textSecondary,
    fontSize: 28,
    fontWeight: "300",
    lineHeight: 30,
  },

  pressed: {
    opacity: 0.6,
  },
});
