import { collection, onSnapshot, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { HeaderComum } from "../components/HeaderComum";
import { db } from "../services/firebaseConfig";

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

export default function Home() {
  const [allAnuncios, setAllAnuncios] = useState<Anuncio[]>([]);
  const [anunciosFiltrados, setAnunciosFiltrados] = useState<Anuncio[]>([]);
  const [vendedores, setVendedores] = useState<string[]>([]);
  const [vendedorSelecionado, setVendedorSelecionado] = useState("Todos");

  useEffect(() => {
    const q = query(collection(db, "anuncios"));
    const unsubSnapshot = onSnapshot(q, (snap) => {
      const lista = snap.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          // Garante fallbacks caso campos antigos do banco não tenham timestamp
          criadoEmTimestamp: data.criadoEmTimestamp || 0 
        };
      }) as Anuncio[];
      
      // Ordena de forma decrescente: do mais novo (maior timestamp) para o mais antigo
      lista.sort((a, b) => (b.criadoEmTimestamp || 0) - (a.criadoEmTimestamp || 0));
      
      setAllAnuncios(lista);
      setAnunciosFiltrados(lista);

      // Mapeia a lista de vendedores únicos para o filtro do topo
      const listaEmails = lista
        .map((item) => item.usuarioEmail || "Desconhecido")
        .filter((value, index, self) => self.indexOf(value) === index);
      
      setVendedores(listaEmails);
    }, (error) => {
      console.error("Erro ao buscar anúncios:", error);
    });

    return unsubSnapshot;
  }, []);

  useEffect(() => {
    if (vendedorSelecionado === "Todos") {
      setAnunciosFiltrados(allAnuncios);
    } else {
      const filtrados = allAnuncios.filter(
        (item) => (item.usuarioEmail || "Desconhecido") === vendedorSelecionado
      );
      setAnunciosFiltrados(filtrados);
    }
  }, [vendedorSelecionado, allAnuncios]);

  return (
    <View style={styles.screen}>
      {/* Cabeçalho comum exigido */}
      <HeaderComum />

      <View style={styles.container}>
        {/* Desafio: Filtro no Topo */}
        <View style={styles.cardFiltro}>
          <Text style={styles.labelFiltro}>Filtrar por Vendedor:</Text>
          <select
            value={vendedorSelecionado}
            onChange={(e) => setVendedorSelecionado(e.target.value)}
            style={{
              width: "100%", padding: "10px", borderRadius: "6px",
              border: "1px solid #ccc", fontSize: "16px", backgroundColor: "#fff"
            }}
          >
            <option value="Todos">Todos</option>
            {vendedores.map((emailText, idx) => (
              <option key={idx} value={emailText}>{emailText}</option>
            ))}
          </select>
        </View>

        <Text style={styles.sectionHeader}>Anúncios Recentes</Text>

        {/* Validação de Filtro Vazio exigida pelo edital */}
        {anunciosFiltrados.length === 0 ? (
          <View style={styles.containerVazio}>
            <Text style={styles.textoVazio}>Nenhum anúncio encontrado</Text>
          </View>
        ) : (
          <FlatList
            data={anunciosFiltrados}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cardAnuncio}>
                <View style={styles.rowAnuncio}>
                  <Text style={styles.titulo}>{item.titulo}</Text>
                  <Text style={styles.preco}>R$ {item.preco}</Text>
                </View>
                
                <Text style={styles.vendedor}>Vendedor: {item.usuarioEmail || "Desconhecido"}</Text>
                <Text style={styles.dataHora}>Postado em: {item.criadoEmString || "Sem data registrada"}</Text>
                
                {/* Limitação de no máximo 3 linhas exigida */}
                <Text numberOfLines={3} style={styles.descricao}>
                  {item.descricao || "Sem descrição detalhada fornecida."}
                </Text>

                {/* Botão de Compra obrigatório */}
                <TouchableOpacity 
                  style={styles.botaoComprar} 
                  onPress={() => Alert.alert("Aviso", "Tente novamente mais tarde")}
                >
                  <Text style={styles.textoBotaoComprar}>Comprar</Text>
                </TouchableOpacity>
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
  cardFiltro: { backgroundColor: "#fff", padding: 14, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: "#e3e6ea" },
  labelFiltro: { fontSize: 14, fontWeight: "bold", marginBottom: 6, color: "#495057" },
  sectionHeader: { fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#212529" },
  cardAnuncio: { backgroundColor: "#fff", padding: 16, marginBottom: 12, borderRadius: 8, borderWidth: 1, borderColor: "#dee2e6" },
  rowAnuncio: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  titulo: { fontSize: 17, fontWeight: "bold", color: "#212529" },
  preco: { color: "#28a745", fontWeight: "bold", fontSize: 16 },
  vendedor: { color: "#495057", fontSize: 13, marginTop: 4 },
  dataHora: { color: "#6c757d", fontSize: 11, marginBottom: 6 },
  descricao: { fontSize: 13, color: "#495057", lineHeight: 18 },
  botaoComprar: { backgroundColor: "#dc3545", padding: 10, borderRadius: 6, alignItems: "center", marginTop: 12 },
  textoBotaoComprar: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  containerVazio: { alignItems: "center", padding: 30 },
  textoVazio: { fontSize: 15, color: "#6c757d", fontWeight: "500" }
});