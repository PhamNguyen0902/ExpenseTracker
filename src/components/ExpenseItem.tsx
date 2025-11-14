import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { formatCurrency, formatDate } from "../utils/format";

interface Expense {
  id: number;
  title: string;
  amount: number;
  type: string;
  createdAt: string;
  deleted?: number;
}

interface Props {
  item: Expense;
  onPress?: () => void;
  onLongPress?: () => void;
}

export default function ExpenseItem({ item, onPress, onLongPress }: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: item.type === "Thu" ? "#d4edda" : "#f8d7da" },
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>{formatDate(item.createdAt)}</Text>
      </View>
      <Text
        style={[
          styles.amount,
          { color: item.type === "Thu" ? "#28a745" : "#dc3545" },
        ]}
      >
        {formatCurrency(item.amount)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  date: {
    fontSize: 12,
    color: "#666",
  },
  amount: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
