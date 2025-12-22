import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import {  debtService } from "../services/debt.service";
import type { IDebtProducts } from "../types/index";

export default function useDebtProducts(isAuth: boolean,debt_id?:string) {
  const { data, isSuccess, refetch, isError, isLoading ,error } = useQuery<IDebtProducts>({
    queryKey: ["DebtsProducts"],
    queryFn: async () => {
      const response = await debtService.getDebtProducts(debt_id);
      return response.data;
    },
   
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
