import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { supplierService } from "../services/supplier.service";
import type { ISupplier } from "../types/index";

export default function useSuppliers() {
  const { data, isSuccess, isError, isLoading } = useQuery<ISupplier[]>({
    queryKey: ["suppliers"],
    queryFn: async () => {
      const response = await supplierService.getSuppliers();
      return response.data;
    },
  });

  useEffect(() => {
    if (isSuccess) console.log("Fetched suppliers:", data);
  }, [isSuccess, data]);

  useEffect(() => {
    if (isError) console.log("Error fetching suppliers:");
  }, [isError]);

  return { data, isSuccess, isError, isLoading };
}
