export const validateItemName = (name: string): string | null => {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return "Item name is required";
  }

  if (trimmedName.length < 2) {
    return "Item name must be at least 2 characters";
  }

  return null;
};

export const validateQuantity = (quantity: string): string | null => {
  const number = Number(quantity);

  if (!quantity.trim()) {
    return "Quantity is required";
  }

  if (isNaN(number)) {
    return "Quantity must be a number";
  }

  if (number <= 0) {
    return "Quantity must be greater than 0";
  }

  if (!Number.isInteger(number)) {
    return "Quantity must be a whole number";
  }

  return null;
};