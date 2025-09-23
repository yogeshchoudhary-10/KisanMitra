import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import React from "react";

export default function Layout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "chat") iconName = focused ? "chatbubbles" : "chatbubbles-outline";
          else if (route.name === "market") iconName = focused ? "cash" : "cash-outline";
          else if (route.name === "settings") iconName = focused ? "settings" : "settings-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#0F4C81",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
        tabBarStyle: { backgroundColor: "#FFFFFF", borderTopColor: "#eee" },
      })}
    />
  );
}
