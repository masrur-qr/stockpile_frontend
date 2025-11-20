import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { categoryService } from "../services/category.service";
import type { ICategory } from "../types/index";

export default function useCategories() {
  const { data, isSuccess, isError, isLoading } = useQuery<ICategory[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await categoryService.getCategories();
      return response.data;
    },
    // select: (data) => data.data
    // enabled: isAuth,
  });

  useEffect(() => {
    if (isSuccess) console.log("Fetched categories:", data);
  }, [isSuccess, data]);

  useEffect(() => {
    if (isError) console.log("Error fetching categories:");
  }, [isError]);

  return { data, isSuccess, isError, isLoading };
}
