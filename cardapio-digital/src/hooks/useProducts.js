import { useEffect, useState, useCallback } from "react";
import { getProducts } from "../data/api";

export function useProducts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Para conectar a interface do usuário (a tela) com a lógica de busca de dados. A tela agora pode chamar a função search do hook para acionar uma nova busca na API com o filtro desejado.

  //Alteração: A função 'load' agora aceita um parâmetro 'query' para a pesquisa.
  const load = useCallback(async (query = "") => {
    try {
      setLoading(true);
      setError("");
      // Passa a query para a função que busca os produtos.
      const data = await getProducts(query);
      setItems(data);
    } catch (e) {
      setError(e.message || "Falha ao carregar produtos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { items, loading, error, reload: () => load(), search: load };
}
