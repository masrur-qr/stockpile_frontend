import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import {  debtService } from "../services/debt.service";
import type { IDebtReturnLogs } from "../types/index";

export default function useDebtsReturnLog(isAuth: boolean,Debt_id?:string) {
  const { data, isSuccess, refetch, isError, isLoading ,error } = useQuery<IDebtReturnLogs[]>({
    queryKey: ["DebtsPaybackLogs"],
    queryFn: async () => {
      const response = await debtService.getDebtReturnLogs(Debt_id);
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
