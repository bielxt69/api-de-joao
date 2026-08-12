import { useEffect, useState } from "react";
import {
  View,
  TextInput,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import { getCurrencies } from "../services/currenciesApi";
import CurrencyCard from "../components/CurrencyCard";

export default function HomeScreen({ navigation }) {
  const [currencies, setCurrencies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCurrencies() {
      const data = await getCurrencies();
      setCurrencies(data);
      setLoading(false);
    }

    loadCurrencies();
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#F59E0B" />
        <Text style={styles.loadingText}>Buscando cotações atualizadas...</Text>
      </View>
    );
  }

  const filteredCurrencies = currencies.filter(
    (item) =>
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.code?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.search}
          placeholder="Pesquisar moeda (ex: USD, Euro)..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredCurrencies}
        keyExtractor={(item) => item.code}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CurrencyCard currency={item} navigation={navigation} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhuma moeda encontrada.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  header: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 6,
  },
  loading: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#94A3B8",
    marginTop: 12,
  },
  search: {
    backgroundColor: "#1E293B",
    color: "#F8FAFC",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#334155",
  },
  listContent: {
    paddingHorizontal: 6,
    paddingBottom: 20,
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    color: "#64748B",
    fontSize: 16,
  },
});