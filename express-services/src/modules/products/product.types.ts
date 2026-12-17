export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProductInput {
  name: string;
  price: number;
  stock: number;
}

export interface UpdateProductInput {
  name?: string;
  price?: number;
  stock?: number;
}

export interface ProductQuery {
  page: number;
  limit: number;
  search?: string;
  sortBy: "name" | "price" | "stock" | "createdAt";
  order: "asc" | "desc";
}
