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
}

export interface IAvailableProducts {
  id:string;
  product:product;
  total_amount:number;
  average_retail_price:number;
  average_purchase_price:number;
}