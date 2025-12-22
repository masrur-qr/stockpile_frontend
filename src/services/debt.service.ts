import axios from "axios";
import type {IReturn,  IDebts,IDebtsPaybackInfo,IDebtsPayback,IDebtLogs,IDebtReturnLogs,IDebtProducts } from "../types/index";

class DebtService {
  private endpoint = "debt";
  
  getDebt() {
    return axios.get<IDebts[]>(
      `${import.meta.env.VITE_API_URL}/get/${this.endpoint}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  private endpoint_debt_logs = "payback/log";

  getDebtLogs(debt_id?:string) {
    return axios.get<IDebtLogs[]>(
      `${import.meta.env.VITE_API_URL}/get/${this.endpoint_debt_logs}?DebtId=${debt_id}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  private endpoint_debt_payback = "debt";
  getDebtPayback(phone?:string) {
    return axios.get<IDebtsPaybackInfo>(
      `${import.meta.env.VITE_API_URL}/remaining/${this.endpoint_debt_payback}?phone=${phone}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  private endpoint_debt_return = "return/log";

  getDebtReturnLogs(debt_id?:string) {
    return axios.get<IDebtReturnLogs[]>(
      `${import.meta.env.VITE_API_URL}/get/${this.endpoint_debt_return}?DebtId=${debt_id}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  private endpoint_debts_product = "single/debt";

  getDebtProducts(debt_id?:string) {
    return axios.get<IDebtProducts>(
      `${import.meta.env.VITE_API_URL}/get/${this.endpoint_debts_product}?DebtId=${debt_id}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  private add_debt_payback = "payback";
  debtPayback(payback: Omit<IDebtsPayback,"">) {
    return axios.put<IDebtsPayback>(
      `${import.meta.env.VITE_API_URL}/debt/${this.add_debt_payback}`,
      payback,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

 
}

export const debtService = new DebtService();
