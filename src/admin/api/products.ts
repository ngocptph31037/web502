import { http } from "./http";

export interface Product {
  id: string | number;
  name: string;
  price: number;
  sale?: number | null;
  description?: string;
  categoryId?: string | number;
  image?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type ProductPayload = Omit<Product, "id" | "createdAt" | "updatedAt">;

export const ProductsAPI = {
  async list(params?: { q?: string }) {
    const { data } = await http.get("/api/products", { params });
    return data as Product[];
  },
  async detail(id: string | number) {
    const { data } = await http.get(`/api/products/${id}`);
    return data as Product;
  },
  async create(payload: ProductPayload) {
    const { data } = await http.post("/api/products", payload);
    return data as Product;
  },
  async update(id: string | number, payload: ProductPayload) {
    const { data } = await http.put(`/api/products/${id}`, payload);
    return data as Product;
  },
  async remove(id: string | number) {
    const { data } = await http.delete(`/api/products/${id}`);
    return data as { success: boolean };
  },
};
