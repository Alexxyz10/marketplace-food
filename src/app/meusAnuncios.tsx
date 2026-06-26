import { useRouter } from "expo-router";
import { collection, deleteDoc, doc, onSnapshot, query, updateDoc, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { HeaderComum } from "../components/HeaderComum";
import { auth, db } from "../services/firebaseConfig";

type Anuncio = {
  id: string;
  titulo: string;
  preco: string;
  usuarioEmail?: string;
  usuarioId?: string;
  descricao?: string;
  criadoEmString?: string;
  criadoEmTimestamp?: number;
};

export default function MeusAnuncios() {
  const router = useRouter();
  const [meusAnuncios, setMeusAnuncios] = useState<Anuncio[]>([]);
  const user = auth.currentUser;

  // Estados para gerenciar a edição em tempo real
  const [idEmEdicao, setIdEmEdicao] = useState<string | null>(null);
  const [novoTitulo, setNovoTitulo] = useState("");
  const [novoPreco, setNovoPreco] = useState("");

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "anuncios"), where("usuarioId", "==", user.uid));
    
    const unsub = onSnapshot(q, (snap) => {
      const lista = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      })) as Anuncio[];

      lista.sort((a, b) => (b.criadoEmTimestamp || 0) - (a.criadoEmTimestamp || 0));
      setMeusAnuncios(lista);
    });

    return unsub;
  }, [user]);

  // Função para Deletar o Anúncio (Compatível com Web/Navegador)
  const handleExcluir = async (idAnuncio: string) => {
    const confirmar = window.confirm("Tem certeza que deseja apagar este anúncio permanentemente?");
    
    if (confirmar) {
      try {
        await deleteDoc(doc(db, "anuncios", idAnuncio));
        alert("Anúncio removido com sucesso!");
      } catch (error) {
        console.error(error);
        alert("Não foi possível excluir o item.");
      }
    }
  };

  // Ativa o modo de edição preenchendo os campos atuais
  const iniciarEdicao = (item: Anuncio) => {
    setIdEmEdicao(item.id);
    setNovoTitulo(item.titulo);
    setNovoPreco(item.preco);
  };

  // Salva a alteração diretamente no Firestore
  const salvarEdicao = async (idAnuncio: string) => {
    if (!novoTitulo || !novoPreco) {
      alert("Os campos não podem ficar vazios.");
      return;
    }

    try {
      const anuncioRef = doc(db, "anuncios", idAnuncio);
      await updateDoc(anuncioRef, {
        titulo: novoTitulo,
        preco: novoPreco
      });
      
      alert("Anúncio atualizado com sucesso!");
      setIdEmEdicao(null); // Desativa o modo de edição
    } catch (error) {
      console.error(error);
      alert("Não foi possível salvar as alterações.");
    }
  };

  return (
    <View style={styles.screen}>
      <HeaderComum />

      <View style={styles.container}>
        <View style={styles.rowTopo}>
          <Text style={styles.sectionHeader}>Meus Anúncios Publicados</Text>
          <TouchableOpacity onPress={() => router.push("/perfil")}>
            <Text style={styles.txtVoltar}>← Voltar</Text>
          </TouchableOpacity>
        </View>

        {meusAnuncios.length === 0 ? (
          <View style={styles.containerVazio}>
            <Text style={styles.textoVazio}>Você ainda não cadastrou nenhum alimento.</Text>
          </View>
        ) : (
          <FlatList
            data={meusAnuncios}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cardAnuncio}>
                {idEmEdicao === item.id ? (
                  /* RENDERIZA O FORMULÁRIO DE EDIÇÃO SE FOR O ITEM SELECIONADO */
                  <View>
                    <Text style={styles.labelEditar}>Editar Título:</Text>
                    <TextInput 
                      style={styles.inputEditar} 
                      value={novoTitulo} 
                      onChangeText={setNovoTitulo} 
                    />

                    <Text style={styles.labelEditar}>Editar Preço (R$):</Text>
                    <TextInput 
                      style={styles.inputEditar} 
                      value={novoPreco} 
                      onChangeText={setNovoPreco} 
                      keyboardType="numeric"
                    />

                    <View style={styles.rowBotoes}>
                      <TouchableOpacity 
                        style={[styles.botaoBase, styles.botaoEditar]} 
                        onPress={() => salvarEdicao(item.id)}
                      >
                        <Text style={styles.textoBotao}>💾 Salvar</Text>
                      </TouchableOpacity>

                      <TouchableOpacity 
                        style={[styles.botaoBase, styles.botaoExcluir]} 
                        onPress={() => setIdEmEdicao(null)}
                      >
                        <Text style={styles.textoBotao}>Cancelar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  /* RENDERIZA VISUALIZAÇÃO NORMAL DO ANÚNCIO */
                  <View>
                    <View style={styles.rowAnuncio}>
                      <Text style={styles.titulo}>{item.titulo}</Text>
                      <Text style={styles.preco}>R$ {item.preco}</Text>
                    </View>
                    <Text style={styles.vendedor}>Vendedor: Você ({item.usuarioEmail})</Text>
                    <Text style={styles.dataHora}>Postado em: {item.criadoEmString || "Sem data"}</Text>
                    <Text numberOfLines={3} style={styles.descricao}>{item.descricao}</Text>

                    {/* Grade de botões com as ações obrigatórias e extras */}
                    <View style={styles.gridBotoes}>
                      <TouchableOpacity 
                        style={[styles.botaoBase, styles.botaoComprar]} 
                        onPress={() => alert("Tente novamente mais tarde")}
                      >
                        <Text style={styles.textoBotao}>Comprar</Text>
                      </TouchableOpacity>

                      <TouchableOpacity 
                        style={[styles.botaoBase, styles.botaoEditar]} 
                        onPress={() => iniciarEdicao(item)}
                      >
                        <Text style={styles.textoBotao}>✏️ Editar</Text>
                      </TouchableOpacity>

                      <TouchableOpacity 
                        style={[styles.botaoBase, styles.botaoExcluir]} 
                        onPress={() => handleExcluir(item.id)}
                      >
                        <Text style={styles.textoBotao}>🗑️ Excluir</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8f9fa" },
  container: { flex: 1, padding: 15, maxWidth: 650, alignSelf: "center", width: "100%" },
  rowTopo: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
  sectionHeader: { fontSize: 18, fontWeight: "bold", color: "#212529" },
  txtVoltar: { color: "#007bff", fontWeight: "bold" },
  cardAnuncio: { backgroundColor: "#fff", padding: 16, marginBottom: 12, borderRadius: 8, borderWidth: 1, borderColor: "#dee2e6" },
  rowAnuncio: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  titulo: { fontSize: 17, fontWeight: "bold", color: "#212529" },
  preco: { color: "#28a745", fontWeight: "bold", fontSize: 16 },
  vendedor: { color: "#495057", fontSize: 13, marginTop: 4 },
  dataHora: { color: "#6c757d", fontSize: 11, marginBottom: 6 },
  descricao: { fontSize: 13, color: "#495057", lineHeight: 18 },
  
  labelEditar: { fontSize: 12, fontWeight: "bold", color: "#495057", marginTop: 8, marginBottom: 3 },
  inputEditar: { borderWidth: 1, borderColor: "#ced4da", padding: 8, borderRadius: 6, fontSize: 14, backgroundColor: "#fff", width: "100%", boxSizing: "border-box", marginBottom: 4 },

  gridBotoes: { flexDirection: "row", justifyContent: "space-between", marginTop: 12, gap: 8 },
  rowBotoes: { flexDirection: "row", justifyContent: "space-between", marginTop: 12, gap: 8 },
  botaoBase: { flex: 1, padding: 10, borderRadius: 6, alignItems: "center", justifyContent: "center" },
  botaoComprar: { backgroundColor: "#dc3545" },
  botaoEditar: { backgroundColor: "#007bff" },
  botaoExcluir: { backgroundColor: "#6c757d" },
  textoBotao: { color: "#fff", fontWeight: "bold", fontSize: 13, textAlign: "center" },

  containerVazio: { alignItems: "center", padding: 40 },
  textoVazio: { fontSize: 15, color: "#6c757d", textAlign: "center" }
});