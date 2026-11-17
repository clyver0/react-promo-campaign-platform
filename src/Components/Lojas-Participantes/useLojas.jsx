import { useQuery } from "@tanstack/react-query";
import api from "../../services/api";

export const useLojas = () => {
  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["filiais"],
    queryFn: async () => {
      const response = await api.get("/filiais");
      return response || [];
    },
  });


  return {
    data,
    loading: isLoading,
    isError,
    error,
  };
};