// hooks/useProducts.js
import { useQuery } from "@tanstack/react-query";
import api from "../../services/api";
export const useProducts = () => {
  const {
    data: data = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      return await api.get("/products");
    },
  });

  {console.log(data)}
  return {
    data,
    loading: isLoading,
    isError,
    error,
  };
};
