// hooks/useProducts.js
import { useQuery } from "@tanstack/react-query";
import { buscarProdutos } from "../../services/produtos";
// Referência estável enquanto carrega (um [] novo a cada render invalidaria os useMemo de quem usa o hook)
const SEM_DADOS = [];

export const useProducts = () => {
  const {
    data: resposta,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["products"],
    // A lista de produtos quase não muda: 30 min em cache, sem refetch ao voltar para a aba (o padrão do app é 1 min)
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
    queryFn: buscarProdutos, // src/services/produtos.js: GET /products + adaptador (único ponto que conhece o formato da API)
  });

  return {
    data: resposta?.produtos ?? SEM_DADOS,
    exemplo: !!resposta?.exemplo,
    loading: isLoading,
    erro: isError,
    recarregar: refetch,
  };
};
