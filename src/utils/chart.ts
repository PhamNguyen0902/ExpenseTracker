// ✅ Chuẩn bị dữ liệu cho BarChart trong StatisticsScreen
export const buildChartData = (expenses: any[]) => {
  const totalThu = expenses
    .filter((e) => e.type === "Thu")
    .reduce((sum, e) => sum + e.amount, 0);
  const totalChi = expenses
    .filter((e) => e.type === "Chi")
    .reduce((sum, e) => sum + e.amount, 0);

  return {
    labels: ["Thu", "Chi"],
    datasets: [
      {
        data: [totalThu, totalChi],
      },
    ],
  };
};
