// ✅ Định dạng tiền tệ (VD: 120000 -> "120.000 ₫")
export const formatCurrency = (value: number): string => {
  if (isNaN(value)) return "0 ₫";
  return value.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
};

// ✅ Định dạng ngày tháng (VD: 2025-11-08T10:00:00Z -> "08/11/2025")
export const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleDateString("vi-VN");
};
