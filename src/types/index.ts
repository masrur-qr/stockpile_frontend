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
