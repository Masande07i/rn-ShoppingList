import AsyncStorage from "@react-native-async-storage/async-storage";
import { ShoppingItem } from "../types/shoppingItem";

const SHOPPING_LIST_KEY = "shoppingList";

export const getShoppingList = async (): Promise<ShoppingItem[]> => {
  try {
    const storedItems = await AsyncStorage.getItem(SHOPPING_LIST_KEY);

    if (!storedItems) {
      return [];
    }

    return JSON.parse(storedItems);
  } catch (error) {
    throw new Error("Failed to load shopping list");
  }
};

export const saveShoppingList = async (
  items: ShoppingItem[]
): Promise<void> => {
  try {
    await AsyncStorage.setItem(
      SHOPPING_LIST_KEY,
      JSON.stringify(items)
    );
  } catch (error) {
    throw new Error("Failed to save shopping list");
  }
};

export const clearShoppingList = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(SHOPPING_LIST_KEY);
  } catch (error) {
    throw new Error("Failed to clear shopping list");
  }
};