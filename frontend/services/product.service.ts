import { instance } from "./instance";
import type { Product } from "@/types/product.types";

export const productService = {
  getProducts: async (): Promise<Product[]> => {
    const { data } = await instance.get<Product[]>("/products");

    return data;
  },
};
