import axios from "axios";
import type { ICategory } from "../types/index";

class CategoryService {
  private endpoint = "category";

  getCategories() {
    return axios.get<ICategory[]>(
      `${import.meta.env.VITE_API_URL}/get/${this.endpoint}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  addCategory(category: Omit<ICategory, "id">) {
    return axios.post<ICategory>(
      `${import.meta.env.VITE_API_URL}/add/${this.endpoint}`,
      category,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}

export const categoryService = new CategoryService();
