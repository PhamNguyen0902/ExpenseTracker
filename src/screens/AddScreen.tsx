import React, { useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { addExpense } from "../database/db";

export default function AddScreen({ navigation }: any) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"Thu" | "Chi">("Thu");

  const titleRef = useRef<TextInput>(null);
  const amountRef = useRef<TextInput>(null);

  const handleSave = async () => {
    if (!title || !amount) return Alert.alert("⚠️ Thiếu thông tin", "Vui lòng nhập đủ nội dung và số tiền.");
    await addExpense(title, parseFloat(amount), type);
    Alert.alert("✅ Thành công", "Đã thêm khoản chi tiêu mới.");
    setTitle("");
    setAmount("");
    setType("Thu");
    titleRef.current?.focus();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>➕ Thêm khoản thu/chi</Text>

      <TextInput
        ref={titleRef}
        placeholder="Nội dung chi tiêu..."
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        ref={amountRef}
        placeholder="Số tiền..."
        keyboardType="numeric"
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
      />
      <View style={styles.radioGroup}>
        <TouchableOpacity
          style={styles.radioItem}
          onPress={() => setType("Thu")}
        >
          <View style={[styles.radioCircle, type === "Thu" && styles.radioSelected]} />
          <Text style={styles.radioLabel}>Thu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.radioItem}
          onPress={() => setType("Chi")}
        >
          <View style={[styles.radioCircle, type === "Chi" && styles.radioSelected]} />
          <Text style={styles.radioLabel}>Chi</Text>
        </TouchableOpacity>
      </View>


      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>💾 Lưu khoản chi</Text>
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
  radioGroup: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    marginBottom: 20,
  },

  radioItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#1d3557",
    marginRight: 8,
  },

  radioSelected: {
    backgroundColor: "#1d3557",
  },

  radioLabel: {
    fontSize: 16,
    color: "#1d3557",
    fontWeight: "500",
  },

});
