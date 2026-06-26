import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "MarketplaceFood" }} />
        <Stack.Screen name="perfil" options={{ title: "Perfil" }} />
        <Stack.Screen name="cadastro" options={{ title: "Cadastro" }} />
        <Stack.Screen name="anunciar" options={{ title: "Anunciar" }} />
        <Stack.Screen name="meusAnuncios" options={{ title: "Meus anúncios" }} />
      </Stack>
    </SafeAreaProvider>
  );
}