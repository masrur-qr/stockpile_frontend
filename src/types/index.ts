export interface ICategory {
  id?: string | number;
  title: string;
  color_code?: string | null;
}

export interface ISupplier {
  id?: string | number;
  phone?: string | number;
  name: string;
  color_code: string;
}

interface iproduct {
  amount:number;
  product_name:string;
  average_price:number;
  product_id:number;
}

export interface ICart {
  debt_id?: string ;
  products: iproduct[];
  payment_method: string;
}


export interface IDebt {
  customer_name: string ;
  phone?: iproduct[];
  comment: string;
}


export interface product {
  product_name: string ;
  bar_codes: string[];
  code:number;
  type:string;
  category:string[];

  amount:number;
  product_id:string;
  average_price:number;
}

export interface IAvailableProducts {
  id:string;
  product:product;
  total_amount:number;
  average_retail_price:number;
  average_purchase_price:number;
}

export interface IReturn {
  debt_id?: string;
  payment_method: string;
  state?: string;
  products: product[];
}

export interface IDebts {
  id?:string;
  customer_name:string;
  comment:string;
  phone?:string;
  status:string
}

export interface IDebtsPaybackInfo {
  Debt:IDebts;
  Cart:number;
  Payback_log:number;
  Return:number;
  Remaining:number;
}
export interface IDebtsPayback {
  debt_id?:string;
  amount:number;
  payback_method:string;
}
export interface IDebtLogs {
  id?:string;
  debt_id:string;
  amount:number;
  payback_method:string;
  cashier_id:string;
  session_id:string;
  date:string;
}
export interface IDebtReturnLogs {
  id?:string;
  products: product[];
  cashier_id:string;
  session_id:string;
  payment_method: string;
  debt_id:string;
  state?: string;
  date:string;
}
export interface IDebtProducts {
  id?:string;
  cashier_id:string;
  debt_id:string;
  products: product[];
  date:string;
  payment_method: string;
  status:string
}