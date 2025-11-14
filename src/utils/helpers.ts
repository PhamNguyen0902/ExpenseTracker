// ✅ Tạo ID ngẫu nhiên cho item
export const generateId = (): string =>
  Math.random().toString(36).substring(2, 10);

// ✅ Tạo timestamp hiện tại
export const getNow = (): string => new Date().toISOString();

// ✅ Tính tổng toàn bộ số tiền
export const calcTotal = (items: any[]): number =>
  items.reduce((sum, i) => sum + (i.amount || 0), 0);
