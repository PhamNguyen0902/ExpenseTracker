import React, { useEffect, useState } from "react";
import { View, Text, Dimensions, StyleSheet } from "react-native";
import { BarChart } from "react-native-chart-kit";
import { getExpenses } from "../database/db";
import { buildChartData } from "../utils/chart";

export default function StatisticsScreen() {
    const [data, setData] = useState<any[]>([]);
    useEffect(() => {
        const fetchData = async () => {
            await getExpenses(setData);
        };
        fetchData();
    }, []);


    const chartData = buildChartData(data);
    const screenWidth = Dimensions.get("window").width - 32;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Biểu đồ tổng Thu - Chi</Text>
            <BarChart
                data={chartData}
                width={screenWidth}
                height={260}
                yAxisLabel=""
                yAxisSuffix=" ₫"
                chartConfig={{
                    backgroundColor: "#fff",
                    backgroundGradientFrom: "#fff",
                    backgroundGradientTo: "#fff",
                    color: (opacity = 1) => `rgba(239, 42, 42, ${opacity})`,
                    labelColor: () => "#333",
                    barPercentage: 0.6,
                }}
                showValuesOnTopOfBars
                fromZero
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    title: { textAlign: "center", fontSize: 18, fontWeight: "bold", marginBottom: 16 },
});
