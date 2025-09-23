import React from "react";
import { View, Text, FlatList, StyleSheet, SafeAreaView } from "react-native";
import { mockMarketPrices } from "../services/mockData";
import { colors, spacing, typography } from "../theme";

export default function MarketScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Market Prices</Text>
        <Text style={styles.sub}>Sample mandi rates — replace with API</Text>
      </View>
      <FlatList
        data={mockMarketPrices}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card} accessible accessibilityRole="button" accessibilityLabel={`Price for ${item.crop}`}>
            <Text style={styles.crop}>{item.crop}</Text>
            <Text style={styles.price}>{item.price}</Text>
            <Text style={styles.unit}>{item.unit || "per quintal"}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.m },
  title: { ...typography.header },
  sub: { ...typography.small, color: colors.grey, marginTop: 6 },
  list: { padding: spacing.m },
  card: {
    backgroundColor: colors.white,
    padding: spacing.m,
    borderRadius: 12,
    marginBottom: spacing.s,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  crop: { fontSize: 18, fontWeight: "700" },
  price: { fontSize: 16, color: colors.secondary, marginTop: 6 },
  unit: { fontSize: 12, color: colors.grey, marginTop: 4 },
});
