import shoppingListReducer, {
  addShoppingItem,
  editShoppingItem,
  deleteShoppingItem,
  toggleShoppingItem,
} from "../features/shoppingListSlice";

import { ShoppingItem } from "../types/shoppingItem";

describe("shoppingListSlice", () => {
  const item: ShoppingItem = {
    id: "1",
    name: "Milk",
    quantity: 2,
    purchased: false,
  };

  test("should start with an empty shopping list", () => {
    const state = shoppingListReducer(undefined, {
      type: "unknown",
    });

    expect(state.items).toEqual([]);
    expect(state.loading).toBe(false);
    expect(state.error).toBe(null);
  });

  test("should add a shopping item", () => {
    const initialState = {
      items: [],
      loading: false,
      error: null,
    };

    const action = {
      type: addShoppingItem.fulfilled.type,
      payload: item,
    };

    const state = shoppingListReducer(
      initialState,
      action
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toEqual(item);
  });

  test("should edit a shopping item", () => {
    const initialState = {
      items: [item],
      loading: false,
      error: null,
    };

    const updatedItem: ShoppingItem = {
      ...item,
      name: "Bread",
      quantity: 3,
    };

    const action = {
      type: editShoppingItem.fulfilled.type,
      payload: updatedItem,
    };

    const state = shoppingListReducer(
      initialState,
      action
    );

    expect(state.items[0]).toEqual(updatedItem);
  });

  test("should delete a shopping item", () => {
    const initialState = {
      items: [item],
      loading: false,
      error: null,
    };

    const action = {
      type: deleteShoppingItem.fulfilled.type,
      payload: item.id,
    };

    const state = shoppingListReducer(
      initialState,
      action
    );

    expect(state.items).toHaveLength(0);
  });

  test("should toggle purchased status", () => {
    const initialState = {
      items: [item],
      loading: false,
      error: null,
    };

    const action = {
      type: toggleShoppingItem.fulfilled.type,
      payload: item.id,
    };

    const state = shoppingListReducer(
      initialState,
      action
    );

    expect(state.items[0].purchased).toBe(true);
  });
});