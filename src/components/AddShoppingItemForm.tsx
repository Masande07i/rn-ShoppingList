import { useState } from "react";
import { StyleSheet, View } from "react-native";
import AppButton from "./AppButton";
import AppInput from "./AppInput";
import { ShoppingItem } from "../types/shoppingItem";
import {
  validateItemName,
  validateQuantity,
} from "../utils/validation";
import { generateId } from "../utils/generateId";
import { colors, spacing } from "../styles/theme";

type AddShoppingItemFormProps = {
  onSubmit: (item: ShoppingItem) => void;
};

export default function AddShoppingItemForm({
  onSubmit,
}: AddShoppingItemFormProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const [nameError, setNameError] = useState<string | null>(
    null
  );

  const [quantityError, setQuantityError] =
    useState<string | null>(null);

  const handleSubmit = () => {
    const itemNameError = validateItemName(name);
    const itemQuantityError = validateQuantity(quantity);

    setNameError(itemNameError);
    setQuantityError(itemQuantityError);

    if (itemNameError || itemQuantityError) {
      return;
    }

    const newItem: ShoppingItem = {
      id: generateId(),
      name: name.trim(),
      quantity: Number(quantity),
      purchased: false,
    };

    onSubmit(newItem);

    setName("");
    setQuantity("");
  };

  return (
    <View style={styles.container}>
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
        title="Add Item"
        icon="add"
        onPress={handleSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: spacing.lg,
    marginTop: spacing.xxl,
  },
});