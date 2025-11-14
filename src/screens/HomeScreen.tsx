import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { getExpenses, softDeleteExpense } from "../database/db";
import { syncToApi } from "../database/syncApi";
import ExpenseItem from "../components/ExpenseItem";
import SearchBar from "../components/SearchBar";

export default function HomeScreen({ navigation }: any) {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const loadData = () => getExpenses(setExpenses);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadData);
    return unsubscribe;
  }, [navigation]);

  const filtered = expenses.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    Alert.alert("Xóa khoản chi?", "Bạn có chắc muốn xóa mục này?", [
      { text: "Hủy", style: "cancel" },
      { text: "Xóa", onPress: () => softDeleteExpense(id, loadData) },
    ]);
  };

  const handleSync = async () => {
    const success = await syncToApi(
      "https://68e7ec14f2707e6128c96089.mockapi.io/items",
      expenses
    );
    Alert.alert(success ? "✅ Thành công" : "❌ Lỗi", success
      ? "Dữ liệu đã đồng bộ lên MockAPI."
      : "Vui lòng kiểm tra kết nối mạng hoặc đường dẫn API."
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📘 EXPENSE TRACKER</Text>
      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Tìm kiếm khoản thu/chi..."
      />

      <ScrollView style={{ marginBottom: 16 }}>
        {filtered.map((item) => (
          <ExpenseItem
            key={item.id}
            item={item}
            onPress={() => navigation.navigate("Edit", { item })}
            onLongPress={() => handleDelete(item.id)}
          />
        ))}
        {filtered.length === 0 && (
          <Text style={styles.emptyText}>Chưa có khoản thu/chi nào</Text>
        )}
      </ScrollView>

      <View style={styles.btnGroup}>
        <TouchableOpacity
          style={[styles.btn, styles.addBtn]}
          onPress={() => navigation.navigate("Add")}
        >
          <Text style={styles.btnText}>➕ Thêm mới</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.trashBtn]}
          onPress={() => navigation.navigate("Trash")}
        >
          <Text style={styles.btnText}>🗑 Thùng rác</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.chartBtn]}
          onPress={() => navigation.navigate("Statistics")}
        >
          <Text style={styles.btnText}>📊 Thống kê</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.syncBtn]}
          onPress={handleSync}
        >
          <Text style={styles.btnText}>☁️ Đồng bộ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 16 },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1d3557",
    textAlign: "center",
    marginBottom: 12,
  },
  btnGroup: { gap: 10, marginTop: 10 },
  btn: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  addBtn: { backgroundColor: "#2a9d8f" },
  trashBtn: { backgroundColor: "#e63946" },
  chartBtn: { backgroundColor: "#1d3557" },
  syncBtn: { backgroundColor: "#457b9d" },
  btnText: { color: "#fff", fontWeight: "bold" },
  emptyText: { textAlign: "center", color: "#888", marginTop: 20 },
});
