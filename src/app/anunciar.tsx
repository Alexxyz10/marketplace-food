import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { HeaderComum } from "../components/HeaderComum";
import { auth, db } from "../services/firebaseConfig";

export default function Anunciar() {
  const router = useRouter();
  const [titulo, setTitulo] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (usuario) => {
      setUser(usuario);
    });
    return unsub;
  }, []);

  const salvarAnuncio = async () => {
    if (!user) {
      Alert.alert("Erro", "Você precisa estar autenticado para publicar.");
      return;
    }
    if (!titulo || !preco || !descricao) {
      Alert.alert("Erro", "Por favor, preencha todos os campos do formulário.");
      return;
    }

    try {
      const agora = new Date();
      
      await addDoc(collection(db, "anuncios"), {
        titulo,
        preco,
        descricao,
        usuarioId: user.uid,
        usuarioEmail: user.email,
        // Informações temporais exigidas para exibição e ordenação por data
        criadoEmString: agora.toLocaleDateString("pt-BR") + " às " + agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        criadoEmTimestamp: agora.getTime()
      });

      Alert.alert("Sucesso!", "Alimento cadastrado com sucesso!");
      router.push("/");
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Falha ao registrar seu anúncio.");
    }
  };

  return (
    <View style={styles.screen}>
      <HeaderComum />
      
      <View style={styles.container}>
        <Text style={styles.subHeader}>Cadastrar Alimento / Refeição</Text>
        
        <TextInput style={styles.input} placeholder="Título do prato" value={titulo} onChangeText={setTitulo} />
        <TextInput style={styles.input} placeholder="Preço (Ex: 24.90)" keyboardType="numeric" value={preco} onChangeText={setPreco} />
        <TextInput style={[styles.input, { height: 90 }]} placeholder="Descrição detalhada do alimento" multiline value={descricao} onChangeText={setDescricao} />

        <TouchableOpacity style={styles.botaoSalvar} onPress={salvarAnuncio}>
          <Text style={styles.textoBotao}>Publicar Itens</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.push("/perfil")}>
          <Text style={styles.textoVoltar}>← Cancelar e Voltar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, padding: 20, maxWidth: 500, alignSelf: "center", width: "100%", justifyContent: "center" },
  subHeader: { fontSize: 20, fontWeight: "bold", marginBottom: 22, textAlign: "center", color: "#333" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 6, marginBottom: 14, fontSize: 15 },
  botaoSalvar: { backgroundColor: "#28a745", padding: 14, borderRadius: 6, alignItems: "center" },
  textoBotao: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  botaoVoltar: { marginTop: 16, alignItems: "center" },
  textoVoltar: { color: "#007bff", fontSize: 14 }
});