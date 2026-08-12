import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#1E293B" },
        headerTintColor: "#F8FAFC",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ title: "Cotações de Moedas" }}
      />
      <Stack.Screen 
        name="details" 
        options={{ title: "Detalhes da Moeda" }}
      />
    </Stack>
  );
}