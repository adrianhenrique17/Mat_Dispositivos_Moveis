import React, { useState, useCallback } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Button,
  TextInput,
} from "react-native";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";

// Para construir a interface da funcionalidade de pesquisa. Com essas mudanças, o usuário tem um campo para digitar, o texto digitado é salvo e, a cada alteração, uma nova busca filtrada é disparada, atualizando a lista de produtos na tela em tempo real.

export default function ProductsScreen() {
  // Alteração: 'search' foi extraído do hook para ser usado na pesquisa.
  const { items, loading, error, reload, search } = useProducts();
  // Estado para controlar o texto da pesquisa.
  const [searchQuery, setSearchQuery] = useState("");

  // Função para lidar com a mudança no texto da pesquisa.
  const handleSearch = (text) => {
    setSearchQuery(text);
    search(text.trim());
  };

  const renderEmpty = () => (
    <View style={styles.center}>
      <Text>Nenhum produto encontrado.</Text>
    </View>
  );

  if (loading && !items.length) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Produtos</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Pesquisar por nome ou ID..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      {error ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
          <Button title="Tentar Novamente" onPress={reload} />
        </View>
      ) : null}

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProductCard product={item} />}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={reload} />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  errorBanner: {
    backgroundColor: "#ffdddd",
    padding: 16,
    margin: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  errorText: {
    color: "#d8000c",
    marginBottom: 10,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  searchInput: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
});
