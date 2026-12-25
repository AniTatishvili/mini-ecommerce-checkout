import { instance } from "./instance";

import type { CreateOrderPayload, Order } from "@/types/order.types";

export const orderService = {
  createOrder: async (payload: CreateOrderPayload): Promise<Order> => {
    const response = await instance.post<Order>("/orders", payload);

    return response.data;
  },

  getOrderById: async (id: string): Promise<Order> => {
    const response = await instance.get<Order>(`/orders/${id}`);

    return response.data;
  },
};
