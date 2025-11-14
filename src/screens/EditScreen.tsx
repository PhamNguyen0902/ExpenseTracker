import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { updateExpense } from "../database/db";

export default function EditScreen({ route, navigation }: any) {
  const { item } = route.params;
  const [title, setTitle] = useState(item.title);
  const [amount, setAmount] = useState(String(item.amount));
  const [type, setType] = useState(item.type);

  const handleUpdate = async () => {
    if (!title || !amount) return Alert.alert("⚠️ Thiếu thông tin");
    await updateExpense(item.id, title, parseFloat(amount), type);
    Alert.alert("✅ Cập nhật thành công");
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>✏️ Sửa khoản chi</Text>

      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Nội dung..." />
      <TextInput style={styles.input} value={amount} onChangeText={setAmount} keyboardType="numeric" placeholder="Số tiền..." />
      <TextInput style={styles.input} value={type} onChangeText={setType} placeholder="Loại (Thu/Chi)" />

      <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
        <Text style={styles.saveText}>💾 Lưu thay đổi</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelText}>⬅ Quay lại</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 20 },
  header: { fontSize: 20, fontWeight: "bold", color: "#1d3557", marginBottom: 16, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: 15,
  },
  saveBtn: {
    backgroundColor: "#2a9d8f",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  saveText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  cancelBtn: {
    backgroundColor: "#e63946",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  cancelText: { color: "#fff", fontWeight: "bold" },
});
