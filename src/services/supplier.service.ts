import axios from "axios";
import type { ISupplier } from "../types/index";

class SupplierService {
  private endpoint = "supplier";

  getSuppliers() {
    return axios.get<ISupplier[]>(
      `${import.meta.env.VITE_API_URL}/get/${this.endpoint}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  addSupplier(supplier: Omit<ISupplier, "id">) {
    return axios.post<ISupplier>(
      `${import.meta.env.VITE_API_URL}/add/${this.endpoint}`,
      supplier,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}

export const supplierService = new SupplierService();
