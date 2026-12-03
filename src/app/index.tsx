import { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AddShoppingItemForm from "../components/AddShoppingItemForm";
import ShoppingItemCard from "../components/ShoppingItemCard";
import { useShoppingList } from "../hooks/useShoppingList";
import { globalStyles } from "../styles/globalStyles";
import { colors, spacing } from "../styles/theme";

export default function HomeScreen() {
  const {
    items,
    loading,
    loadItems,
    addItem,
    deleteItem,
    togglePurchased,
  } = useShoppingList();

  useEffect(() => {
    loadItems();
  }, [loadItems]);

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

            <AddShoppingItemForm onSubmit={addItem} />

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
            onEdit={() => {}}
            onDelete={() => deleteItem(item.id)}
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
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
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