import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth } from "../services/firebaseConfig";

export default function Cadastro() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function cadastrar() {
    if (!email || !senha) {
      window.alert("Por favor, preencha todos os campos.");
      return;
    }
    try {
      console.log("Tentando cadastrar:", email);
      const resultado = await createUserWithEmailAndPassword(auth, email.trim(), senha);
      console.log("Sucesso ao cadastrar!", resultado.user);
      
      window.alert("Conta criada com sucesso!");
      router.push("/perfil");
    } catch (error: any) {
      console.error("Erro completo do Firebase:", error);
      window.alert("Erro ao criar conta: " + error.message);
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.push("/perfil")}>
        <Text style={styles.textoBotaoVoltar}>← Voltar para o Login</Text>
      </TouchableOpacity>

      <View style={styles.cardCadastro}>
        <Text style={styles.titulo}>Criar Conta</Text>

        <TextInput 
          placeholder="Digite seu melhor Email" 
          value={email} 
          onChangeText={setEmail} 
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input} 
        />
        
        <TextInput 
          placeholder="Crie uma Senha forte" 
          value={senha} 
          onChangeText={setSenha} 
          secureTextEntry 
          style={styles.input} 
        />

        <TouchableOpacity style={styles.botaoCriar} onPress={cadastrar}>
          <Text style={styles.textoBotaoCriar}>CRIAR CONTA</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  botaoVoltar: { alignSelf: "flex-start", marginBottom: 20, padding: 10 },
  textoBotaoVoltar: { color: "#007bff", fontWeight: "600", fontSize: 16 },
  cardCadastro: { backgroundColor: "#fff", padding: 24, borderRadius: 12, width: "100%", maxWidth: 450, alignSelf: "center", marginTop: 40, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: "#222" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 12, marginBottom: 16, fontSize: 16, backgroundColor: "#fff" },
  botaoCriar: { backgroundColor: "#007bff", padding: 14, borderRadius: 8, alignItems: "center", marginTop: 10 },
  textoBotaoCriar: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});