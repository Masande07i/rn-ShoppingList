import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  addShoppingItem,
  deleteShoppingItem,
  editShoppingItem,
  loadShoppingList,
  toggleShoppingItem,
  clearError,
} from "../features/shoppingListSlice";
import { ShoppingItem } from "../types/shoppingItem";

export const useShoppingList = () => {
  const dispatch = useAppDispatch();

  const items = useAppSelector(
    (state) => state.shoppingList.items
  );

  const loading = useAppSelector(
    (state) => state.shoppingList.loading
  );

  const error = useAppSelector(
    (state) => state.shoppingList.error
  );

  const loadItems = useCallback(() => {
    dispatch(loadShoppingList());
  }, [dispatch]);

  const addItem = useCallback(
    (item: ShoppingItem) => {
      dispatch(addShoppingItem(item));
    },
    [dispatch]
  );

  const editItem = useCallback(
    (item: ShoppingItem) => {
      dispatch(editShoppingItem(item));
    },
    [dispatch]
  );

  const deleteItem = useCallback(
    (id: string) => {
      dispatch(deleteShoppingItem(id));
    },
    [dispatch]
  );

  const togglePurchased = useCallback(
    (id: string) => {
      dispatch(toggleShoppingItem(id));
    },
    [dispatch]
  );

  const dismissError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    items,
    loading,
    error,
    loadItems,
    addItem,
    editItem,
    deleteItem,
    togglePurchased,
    dismissError,
  };
};