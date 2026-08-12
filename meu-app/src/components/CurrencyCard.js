import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function CurrencyCard({ currency }) {
  const isPositive = parseFloat(currency.pctChange) >= 0;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        router.push({
          pathname: "/details",
          params: { currencyData: JSON.stringify(currency) },
        })
      }
    >
      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.code}>{currency.code}</Text>
          <View
            style={[
              styles.badgeVariation,
              { backgroundColor: isPositive ? "#10B98122" : "#EF444422" },
            ]}
          >
            <Text
              style={[
                styles.badgeVariationText,
                { color: isPositive ? "#34D399" : "#F87171" },
              ]}
            >
              {isPositive ? "+" : ""}
              {parseFloat(currency.pctChange).toFixed(2)}%
            </Text>
          </View>
        </View>

        <Text style={styles.name} numberOfLines={1}>
          {currency.name ? currency.name.split("/")[0] : currency.code}
        </Text>

        <Text style={styles.price}>
          R$ {parseFloat(currency.bid).toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#1E293B",
    margin: 6,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    borderWidth: 1,
    borderColor: "#334155",
  },
  infoContainer: {
    padding: 14,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  code: {
    fontSize: 18,
    fontWeight: "800",
    color: "#F8FAFC",
  },
  name: {
    fontSize: 13,
    color: "#94A3B8",
    marginBottom: 12,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F59E0B",
  },
  badgeVariation: {
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 6,
  },
  badgeVariationText: {
    fontSize: 11,
    fontWeight: "700",
  },
});