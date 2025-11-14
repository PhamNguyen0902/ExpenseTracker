// App.tsx
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";

import HomeScreen from "./src/screens/HomeScreen";
import AddScreen from "./src/screens/AddScreen";
import EditScreen from "./src/screens/EditScreen";
import TrashScreen from "./src/screens/TrashScreen";
import StatisticsScreen from "./src/screens/StatisticsScreen";

import { initDB } from "./src/database/db";

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    initDB();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: "EXPENSE TRACKER" }}
          />
          <Stack.Screen
            name="Add"
            component={AddScreen}
            options={{ title: "Thêm khoản thu/chi" }}
          />
          <Stack.Screen
            name="Edit"
            component={EditScreen}
            options={{ title: "Chỉnh sửa khoản thu/chi" }}
          />
          <Stack.Screen
            name="Trash"
            component={TrashScreen}
            options={{ title: "Khoản đã xóa" }}
          />
          <Stack.Screen
            name="Statistics"
            component={StatisticsScreen}
            options={{ title: "Thống kê thu/chi" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
