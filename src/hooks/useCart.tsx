import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { cartService } from "../services/cart.service";
import type { IAvailableProducts } from "../types/index";

export default function useAvailableProducts(isAuth: boolean) {
  const { data, isSuccess,refetch, isError, isLoading } = useQuery<IAvailableProducts[]>({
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
    if (isError) console.log("Error fetching categories:");
  }, [isError]);

  return { data, isSuccess,refetch, isError, isLoading };
}
