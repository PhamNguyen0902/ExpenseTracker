import * as SQLite from "expo-sqlite";
import { Platform } from "react-native";

// ✅ Mở database theo SDK mới (Expo 52+)
let db: SQLite.SQLiteDatabase | any;

if (Platform.OS === "web") {
  // Tránh crash nếu chạy trên web
  db = {
    transaction: () => ({
      executeSql: () => console.warn("SQLite không hỗ trợ trên Web."),
    }),
  };
} else {
  // ✅ Chỉ còn openDatabaseSync, dùng đúng hàm này
  db = SQLite.openDatabaseSync("expenses.db");
}

// ===========================
// ✅ Tạo bảng
// ===========================
export const initDB = (): void => {
  db.execAsync?.(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      type TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      deleted INTEGER DEFAULT 0
    );
  `);
};

// ===========================
// ✅ Thêm dữ liệu
// ===========================
export const addExpense = async (
  title: string,
  amount: number,
  type: string
): Promise<void> => {
  const createdAt = new Date().toISOString();
  await db.runAsync?.(
    "INSERT INTO expenses (title, amount, type, createdAt) VALUES (?, ?, ?, ?)",
    [title, amount, type, createdAt]
  );
};

// ===========================
// ✅ Lấy danh sách
// ===========================
export const getExpenses = async (callback: (rows: any[]) => void): Promise<void> => {
  const result = await db.getAllAsync?.(
    "SELECT * FROM expenses WHERE deleted = 0 ORDER BY id DESC"
  );
  callback(result || []);
};

// ===========================
// ✅ Lấy các mục đã xóa
// ===========================
export const getDeletedExpenses = (callback: (rows: any[]) => void): void => {
  db.getAllAsync?.("SELECT * FROM expenses WHERE deleted = 1 ORDER BY id DESC")
    .then((result: any) => callback(result || []))
    .catch((err: any) => console.error("❌ Lỗi lấy danh sách đã xóa:", err));
};


// ===========================
// ✅ Cập nhật dữ liệu
// ===========================
export const updateExpense = async (
  id: number,
  title: string,
  amount: number,
  type: string
): Promise<void> => {
  await db.runAsync?.(
    "UPDATE expenses SET title=?, amount=?, type=? WHERE id=?",
    [title, amount, type, id]
  );
};

// ===========================
// ✅ Xóa mềm / Khôi phục / Xóa thật
// ===========================
export const softDeleteExpense = async (id: number, callback?: () => void): Promise<void> => {
  await db.runAsync?.("UPDATE expenses SET deleted = 1 WHERE id = ?", [id]);
  callback && callback();
};

export const restoreExpense = async (id: number, callback?: () => void): Promise<void> => {
  await db.runAsync?.("UPDATE expenses SET deleted = 0 WHERE id = ?", [id]);
  callback && callback();
};

export const deleteExpense = async (id: number, callback?: () => void): Promise<void> => {
  await db.runAsync?.("DELETE FROM expenses WHERE id = ?", [id]);
  callback && callback();
};

export default db;
