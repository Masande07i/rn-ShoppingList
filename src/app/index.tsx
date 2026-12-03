import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AddShoppingItemForm from "../components/AddShoppingItemForm";
import EditShoppingItemModal from "../components/shopping/EditShoppingItemModal";
import FeedbackMessage from "../components/common/FeedbackMessage";
import ShoppingItemCard from "../components/shopping/ShoppingItemCard";
import { useShoppingList } from "../hooks/useShoppingList";
import { ShoppingItem } from "../types/shoppingItem";
import { globalStyles } from "../styles/globalStyles";
import { colors, spacing } from "../styles/theme";

type Feedback = {
  message: string;
  type: "success" | "error";
};

export default function HomeScreen() {
  const [selectedItem, setSelectedItem] =
    useState<ShoppingItem | null>(null);

  const [editModalVisible, setEditModalVisible] =
    useState(false);

  const [feedback, setFeedback] =
    useState<Feedback | null>(null);

  const {
    items,
    loading,
    loadItems,
    addItem,
    editItem,
    deleteItem,
    togglePurchased,
  } = useShoppingList();

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timer = setTimeout(() => {
      setFeedback(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [feedback]);

  const handleAdd = async (item: ShoppingItem) => {
    try {
      await addItem(item).unwrap();

      setFeedback({
        message: "Item added successfully",
        type: "success",
      });
    } catch (error) {
      setFeedback({
        message: "Failed to add item",
        type: "error",
      });
    }
  };

  const handleEdit = (item: ShoppingItem) => {
    setSelectedItem(item);
    setEditModalVisible(true);
  };

  const handleCloseEdit = () => {
    setEditModalVisible(false);
    setSelectedItem(null);
  };

  const handleSaveEdit = async (item: ShoppingItem) => {
    try {
      await editItem(item).unwrap();

      setFeedback({
        message: "Item updated successfully",
        type: "success",
      });

      handleCloseEdit();
    } catch (error) {
      setFeedback({
        message: "Failed to update item",
        type: "error",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteItem(id).unwrap();

      setFeedback({
        message: "Item deleted successfully",
        type: "success",
      });
    } catch (error) {
      setFeedback({
        message: "Failed to delete item",
        type: "error",
      });
    }
  };

  return (
    <View style={globalStyles.screen}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <Text style={globalStyles.title}>
              My Shopping List
            </Text>

            <Text style={globalStyles.subtitle}>
              Keep track of what you need
            </Text>

            {feedback && (
              <View style={styles.feedback}>
                <FeedbackMessage
                  message={feedback.message}
                  type={feedback.type}
                />
              </View>
            )}

            <AddShoppingItemForm onSubmit={handleAdd} />

            <Text style={styles.itemCount}>
              {items.length}{" "}
              {items.length === 1 ? "Item" : "Items"}
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <ShoppingItemCard
            item={item}
            onToggle={() => togglePurchased(item.id)}
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              size="large"
              color={colors.primary}
              style={styles.loader}
            />
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>
                Your shopping list is empty
              </Text>

              <Text style={styles.emptyText}>
                Add your first item above.
              </Text>
            </View>
          )
        }
      />

      <EditShoppingItemModal
        visible={editModalVisible}
        item={selectedItem}
        onClose={handleCloseEdit}
        onSave={handleSaveEdit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
  },

  feedback: {
    marginTop: spacing.lg,
  },

  itemCount: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "600",
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },

  loader: {
    marginTop: spacing.xxxl,
  },

  emptyState: {
    alignItems: "center",
    paddingVertical: spacing.xxxl,
  },

  emptyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "600",
  },

  emptyText: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: spacing.sm,
  },
});