import axios from "axios";
import type { ICart,IDebt ,IAvailableProducts} from "../types/index";

class CartService {
  private endpoint = "cart";
  
  
  createCart(ICart: Omit<ICart, "debt_id">) {
    return axios.put<ICart>(
      `${import.meta.env.VITE_API_URL}/create/${this.endpoint}`,
      ICart,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
  
  private endpoint_debt = "debt/cart";
  createDebt(IDebt: Omit<IDebt, "phone">) {
    return axios.put<ICart>(
      `${import.meta.env.VITE_API_URL}/create/${this.endpoint_debt}`,
      IDebt,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
  private endpoint_available_product = "available/products";
  getAvailable() {
    return axios.get<IAvailableProducts[]>(
      `${import.meta.env.VITE_API_URL}/get/${this.endpoint_available_product}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}

export const cartService = new CartService();
