import axios from "axios";

// 🧩 Hàm xoá dữ liệu cũ trên MockAPI (nếu muốn reset)
export const clearRemoteData = async (apiUrl: string) => {
  try {
    const response = await axios.get(apiUrl);
    const items = response.data;
    for (const item of items) {
      await axios.delete(`${apiUrl}/${item.id}`);
    }
    console.log("🧹 Xóa dữ liệu cũ trên MockAPI thành công");
  } catch (error) {
    console.error("❌ Lỗi khi xóa dữ liệu cũ:", error);
  }
};

// 🧩 Hàm đồng bộ SQLite → MockAPI
export const syncToApi = async (apiUrl: string, localData: any[]) => {
  if (!localData || localData.length === 0) {
    console.log("⚠️ Không có dữ liệu để đồng bộ");
    return false;
  }

  try {
    console.log("📤 Đang đồng bộ lên MockAPI...");
    for (const item of localData) {
      // Xây dựng object đúng schema trên MockAPI.io
      const payload = {
        title: item.title,
        amount: item.amount,
        type: item.type,
        createdAt: item.createdAt,
        deleted: item.deleted || 0,
      };

      await axios.post(apiUrl, payload);
    }

    console.log("✅ Đồng bộ thành công tất cả mục");
    return true;
  } catch (error) {
    console.error("❌ Lỗi khi đồng bộ:", error);
    return false;
  }
};
