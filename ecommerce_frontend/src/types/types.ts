export interface Product {
  id: string;
  productName: string;
  stock: number;
}

export interface Cart {
  productIds: string[];
}