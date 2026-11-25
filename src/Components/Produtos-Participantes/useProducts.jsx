// hooks/useProducts.js
import { useQuery } from "@tanstack/react-query";
import api from "../../services/api";
// Referência estável enquanto carrega (um [] novo a cada render invalidaria os useMemo de quem usa o hook)
const SEM_DADOS = [];

export const useProducts = () => {
  const {
    data: resposta,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    // A lista de produtos quase não muda: 30 min em cache, sem refetch ao voltar para a aba (o padrão do app é 1 min)
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      try {
        return { lista: await api.get("/products"), exemplo: false };
      } catch (erro) {
        // Só em desenvolvimento: sem API local, usa dados de exemplo para ver o layout.
        if (import.meta.env.DEV) {
          const { produtosMock } = await import("../../data/produtosMock.js");
          return { lista: produtosMock, exemplo: true };
        }
        throw erro;
      }
    },
  });

  return {
    data: Array.isArray(resposta?.lista) ? resposta.lista : SEM_DADOS,
    exemplo: !!resposta?.exemplo,
    loading: isLoading,
    isError,
    error,
  };
};
