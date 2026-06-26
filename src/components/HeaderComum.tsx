import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function HeaderComum() {
  const router = useRouter();

  return (
    <View style={styles.headerContainer}>
      {/* Espaçador invisível à esquerda para equilibrar o flexbox e manter a logo ao centro */}
      <View style={styles.espacador} />
      
      {/* Logomarca do Aplicativo ao Centro */}
      <Text style={styles.logoText}>🍔 MarketFood</Text>
      
      {/* Ícone / Botão de Perfil à Direita */}
      <TouchableOpacity style={styles.perfilIcon} onPress={() => router.push("/perfil")}>
        <Text style={styles.emojiIcon}>👤</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 15,
    paddingBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e3e6ea",
    width: "100%",
  },
  espacador: { width: 32 },
  logoText: { fontSize: 20, fontWeight: "bold", color: "#dc3545", textAlign: "center" },
  perfilIcon: { padding: 4 },
  emojiIcon: { fontSize: 22 }
});