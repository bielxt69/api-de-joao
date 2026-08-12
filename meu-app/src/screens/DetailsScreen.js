import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function DetailsScreen() {
  const params = useLocalSearchParams();
  const currency = params.currencyData ? JSON.parse(params.currencyData) : {};
  const isPositive = parseFloat(currency.pctChange || 0) >= 0;

  const formatDate = (timestamp) => {
    if (!timestamp) return "N/A";
    const date = new Date(parseInt(timestamp) * 1000);
    return date.toLocaleString("pt-BR");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.priceCard}>
          <Text style={styles.codeTitle}>
            {currency.code} / {currency.codein}
          </Text>
          <Text style={styles.currencyName}>{currency.name}</Text>
          <Text style={styles.mainPrice}>
            R$ {parseFloat(currency.bid || 0).toFixed(4)}
          </Text>

          <View
            style={[
              styles.variationBadge,
              { backgroundColor: isPositive ? "#10B98122" : "#EF444422" },
            ]}
          >
            <Text
              style={[
                styles.variationText,
                { color: isPositive ? "#34D399" : "#F87171" },
              ]}
            >
              Variação: {isPositive ? "+" : ""}
              {currency.varBid} ({currency.pctChange}%)
            </Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>DETALHES DA COTAÇÃO</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Valor de Compra (Bid):</Text>
            <Text style={styles.detailValue}>
              R$ {parseFloat(currency.bid || 0).toFixed(4)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Valor de Venda (Ask):</Text>
            <Text style={styles.detailValue}>
              R$ {parseFloat(currency.ask || 0).toFixed(4)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Máxima do Dia (High):</Text>
            <Text style={styles.detailValue}>
              R$ {parseFloat(currency.high || 0).toFixed(4)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Mínima do Dia (Low):</Text>
            <Text style={styles.detailValue}>
              R$ {parseFloat(currency.low || 0).toFixed(4)}
            </Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>INFORMAÇÕES ADICIONAIS</Text>
          <Text style={styles.infoText}>
            Última Atualização: {formatDate(currency.timestamp)}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  content: {
    padding: 20,
  },
  priceCard: {
    width: "100%",
    backgroundColor: "#1E293B",
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#334155",
  },
  codeTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#F8FAFC",
  },
  currencyName: {
    fontSize: 14,
    color: "#94A3B8",
    marginTop: 2,
    marginBottom: 16,
    textAlign: "center",
  },
  mainPrice: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#F59E0B",
    marginBottom: 12,
  },
  variationBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  variationText: {
    fontSize: 13,
    fontWeight: "700",
  },
  sectionCard: {
    width: "100%",
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  sectionTitle: {
    color: "#F59E0B",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#33415511",
    paddingBottom: 6,
  },
  detailLabel: {
    color: "#94A3B8",
    fontSize: 14,
  },
  detailValue: {
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "600",
  },
  infoText: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 20,
  },
});