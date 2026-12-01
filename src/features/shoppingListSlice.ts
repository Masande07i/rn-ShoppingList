import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ShoppingItem } from "../types/shoppingItem"

type ShoppingListState = {
  items: ShoppingItem[];
};

const initialState: ShoppingListState = {
  items: [],
};

const shoppingListSlice = createSlice({
  name: "shoppingList",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<ShoppingItem>) => {
      state.items.push(action.payload);
    },

    editItem: (state, action: PayloadAction<ShoppingItem>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },

    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    togglePurchased: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.purchased = !item.purchased;
      }
    },
  },
});

export const {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
} = shoppingListSlice.actions;

export default shoppingListSlice.reducer;