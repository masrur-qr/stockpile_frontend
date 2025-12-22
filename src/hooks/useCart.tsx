import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { cartService } from "../services/cart.service";
import type { IAvailableProducts } from "../types/index";

export default function useAvailableProducts(isAuth: boolean) {
  const { data, isSuccess, refetch, isError, isLoading ,error } = useQuery<IAvailableProducts[]>({
    queryKey: ["AvailableProduct"],
    queryFn: async () => {
      const response = await cartService.getAvailable();
      return response.data;
    },
    // select: (data) => data.data
    enabled: isAuth,
  });

  useEffect(() => {
    if (isSuccess) console.log("Fetched categories:", data);
  }, [isSuccess, data]);

  useEffect(() => {
    if (isError) {
      const axiosErr = error as any;
      console.log("Error fetching:", axiosErr?.response?.data);
    }
  }, [isError, error]);

  return { data, isSuccess, refetch, isError, isLoading,error  };
}
