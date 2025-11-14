import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Alert, TouchableOpacity, StyleSheet } from "react-native";
import { getDeletedExpenses, restoreExpense, deleteExpense } from "../database/db";
import ExpenseItem from "../components/ExpenseItem";

export default function TrashScreen() {
  const [deleted, setDeleted] = useState<any[]>([]);

  const loadData = () => getDeletedExpenses(setDeleted);
  useEffect(() => { loadData(); }, []);

  const handleRestore = (id: number) => restoreExpense(id, loadData);
  const handleDelete = (id: number) =>
    Alert.alert("Xóa vĩnh viễn?", "Không thể hoàn tác sau khi xóa!", [
      { text: "Hủy" },
      { text: "Xóa", onPress: () => deleteExpense(id, loadData) },
    ]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🗑 Thùng rác</Text>
      {deleted.length === 0 ? (
        <Text style={styles.empty}>Không có khoản nào bị xóa</Text>
      ) : (
        <ScrollView>
          {deleted.map((item) => (
            <ExpenseItem
              key={item.id}
              item={item}
              onPress={() => handleRestore(item.id)}
              onLongPress={() => handleDelete(item.id)}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 16 },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#e63946",
    marginBottom: 12,
    textAlign: "center",
  },
  empty: { textAlign: "center", color: "#777", marginTop: 20 },
});
