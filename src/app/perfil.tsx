import { useRouter } from "expo-router";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { HeaderComum } from "../components/HeaderComum";
import { auth } from "../services/firebaseConfig";

export default function Perfil() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (usuario) => setUser(usuario));
    return unsub;
  }, []);

  const handleLogin = async () => {
    if (!email || !senha) return Alert.alert("Erro", "Preencha todos os campos.");
    try {
      await signInWithEmailAndPassword(auth, email, senha);
    } catch (error: any) {
      Alert.alert("Erro ao entrar", error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert("Sucesso", "Você saiu da conta.");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível sair.");
    }
  };

  return (
    <View style={styles.screen}>
      <HeaderComum />
      <View style={styles.container}>
        {user ? (
          /* CASO USUÁRIO ESTEJA LOGADO */
          <View style={styles.cardPerfil}>
            <Text style={styles.bemVindo}>Bem-vindo!</Text>
            <Text style={styles.emailText}>{user.email}</Text>

            {/* Botão 1: Anunciar */}
            <TouchableOpacity style={styles.btnAnunciar} onPress={() => router.push("/anunciar")}>
              <Text style={styles.txtBtn}>Anunciar novo item</Text>
            </TouchableOpacity>

            {/* Botão 2: Ver Meus Anúncios (O que estava faltando!) */}
            <TouchableOpacity style={styles.btnMeusAnuncios} onPress={() => router.push("/meusAnuncios")}>
              <Text style={styles.txtBtn}>Ver meus anúncios</Text>
            </TouchableOpacity>

            {/* Botão 3: Logout */}
            <TouchableOpacity style={styles.btnLogout} onPress={handleLogout}>
              <Text style={styles.txtBtn}>Logout</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* CASO USUÁRIO NÃO ESTEJA LOGADO */
          <View style={styles.cardPerfil}>
            <Text style={styles.tituloLogin}>Login</Text>
            <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" />
            <TextInput style={styles.input} placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />
            
            <TouchableOpacity style={styles.btnAnunciar} onPress={handleLogin}>
              <Text style={styles.txtBtn}>ENTRAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnLink} onPress={() => router.push("/cadastro")}>
              <Text style={styles.txtLink}>Não tem conta? Cadastrar-se</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8f9fa" },
  container: { flex: 1, padding: 20, justifyContent: "center", alignItems: "center" },
  cardPerfil: { backgroundColor: "#fff", padding: 24, borderRadius: 12, width: "100%", maxWidth: 400, boxShadow: "0px 4px 10px rgba(0,0,0,0.05)" },
  bemVindo: { fontSize: 20, fontWeight: "bold", textAlign: "center", color: "#333" },
  emailText: { fontSize: 14, color: "#666", textAlign: "center", marginBottom: 20 },
  tituloLogin: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 15 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 6, marginBottom: 12, width: "100%" },
  btnAnunciar: { backgroundColor: "#ff5a60", padding: 14, borderRadius: 6, alignItems: "center", marginBottom: 10 },
  btnMeusAnuncios: { backgroundColor: "#007bff", padding: 14, borderRadius: 6, alignItems: "center", marginBottom: 10 },
  btnLogout: { backgroundColor: "#6c757d", padding: 14, borderRadius: 6, alignItems: "center" },
  txtBtn: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  btnLink: { marginTop: 15, alignItems: "center" },
  txtLink: { color: "#007bff", fontWeight: "600" }
});