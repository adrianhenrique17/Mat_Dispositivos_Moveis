import { API_URL } from "./config";

// Para que a camada de comunicação com a API pudesse enviar o termo pesquisado pelo usuário. Se a função recebe uma query, ela a anexa à URL da requisição, ativando o filtro que criamos na API.

async function fetchWithTimeout(resource, options = {}) {
  const { timeout = 8000 } = options;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  const response = await fetch(resource, {
    ...options,
    signal: controller.signal,
  });
  clearTimeout(id);
  return response;
}

export async function getProducts(query = "") {
  try {
    // Alteração: Adicionado o parâmetro 'query' para a pesquisa. Se 'query' tiver um valor, ele é adicionado como um parâmetro 'name' na URL.
    const url = `${API_URL}/products${
      query ? `?name=${encodeURIComponent(query)}` : ""
    }`;
    const res = await fetchWithTimeout(url, { timeout: 8000 });
    const json = await res.json().catch(() => ({}));

    if (!res.ok || !json?.success) {
      const msg = json?.message || `Erro HTTP ${res.status}`;
      throw new Error(msg);
    }

    return json.data; // array de produtos
  } catch (err) {
    console.error("[getProducts] Falha ao buscar produtos:", err);
    throw err.name === "AbortError"
      ? new Error("Tempo de conexão excedido. Verifique a rede/URL da API.")
      : err;
  }
}
