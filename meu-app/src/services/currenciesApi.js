export async function getCurrencies() {
  try {
    // Busca as principais moedas em relação ao BRL (Real)
    const response = await fetch(
      "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL,ETH-BRL,CAD-BRL,AUD-BRL,JPY-BRL,CHF-BRL,CNY-BRL"
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    // Converte o objeto retornado em um Array para usarmos no FlatList
    return Object.values(data);
  } catch (error) {
    console.error("Erro ao buscar cotações:", error);
    return [];
  }
}