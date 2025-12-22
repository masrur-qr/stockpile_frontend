import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import {  debtService } from "../services/debt.service";
import type { IDebts  } from "../types/index";

export default function useDebts(isAuth: boolean) {
  const { data, isSuccess, refetch, isError, isLoading ,error } = useQuery<IDebts[]>({
    queryKey: ["Debts"],
    queryFn: async () => {
      const response = await debtService.getDebt();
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
