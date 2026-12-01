import {createAsyncThunk,createSlice,PayloadAction,} from "@reduxjs/toolkit";
import { ShoppingItem } from "../types/shoppingItem";
import {getShoppingList,saveShoppingList,} from "../services/shoppingListService";

type ShoppingListState = {
  items: ShoppingItem[];
  loading: boolean;
  error: string | null;
};

const initialState: ShoppingListState = {
  items: [],
  loading: false,
  error: null,
};

export const loadShoppingList = createAsyncThunk(
  "shoppingList/loadShoppingList",
  async () => {
    return await getShoppingList();
  }
);

export const addShoppingItem = createAsyncThunk(
  "shoppingList/addShoppingItem",
  async (item: ShoppingItem, { getState }) => {
    const state = getState() as {
      shoppingList: ShoppingListState;
    };

    const updatedItems = [...state.shoppingList.items, item];

    await saveShoppingList(updatedItems);

    return item;
  }
);

export const editShoppingItem = createAsyncThunk(
  "shoppingList/editShoppingItem",
  async (item: ShoppingItem, { getState }) => {
    const state = getState() as {
      shoppingList: ShoppingListState;
    };

    const updatedItems = state.shoppingList.items.map(
      (existingItem) =>
        existingItem.id === item.id ? item : existingItem
    );

    await saveShoppingList(updatedItems);

    return item;
  }
);

export const deleteShoppingItem = createAsyncThunk(
  "shoppingList/deleteShoppingItem",
  async (id: string, { getState }) => {
    const state = getState() as {
      shoppingList: ShoppingListState;
    };

    const updatedItems = state.shoppingList.items.filter(
      (item) => item.id !== id
    );

    await saveShoppingList(updatedItems);

    return id;
  }
);

export const toggleShoppingItem = createAsyncThunk(
  "shoppingList/toggleShoppingItem",
  async (id: string, { getState }) => {
    const state = getState() as {
      shoppingList: ShoppingListState;
    };

    const updatedItems = state.shoppingList.items.map((item) =>
      item.id === id
        ? { ...item, purchased: !item.purchased }
        : item
    );

    await saveShoppingList(updatedItems);

    return id;
  }
);

const shoppingListSlice = createSlice({
  name: "shoppingList",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loadShoppingList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loadShoppingList.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      .addCase(loadShoppingList.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load shopping list";
      })

      .addCase(addShoppingItem.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      .addCase(addShoppingItem.rejected, (state) => {
        state.error = "Failed to add item";
      })

      .addCase(editShoppingItem.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      .addCase(editShoppingItem.rejected, (state) => {
        state.error = "Failed to edit item";
      })

      .addCase(deleteShoppingItem.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item.id !== action.payload
        );
      })

      .addCase(deleteShoppingItem.rejected, (state) => {
        state.error = "Failed to delete item";
      })

      .addCase(toggleShoppingItem.fulfilled, (state, action) => {
        const item = state.items.find(
          (item) => item.id === action.payload
        );

        if (item) {
          item.purchased = !item.purchased;
        }
      })

      .addCase(toggleShoppingItem.rejected, (state) => {
        state.error = "Failed to update item";
      });
  },
});

export const { clearError } = shoppingListSlice.actions;

export default shoppingListSlice.reducer;