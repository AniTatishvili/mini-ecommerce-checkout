export interface CreateOrderItem {
  productId: string;
  quantity: number;
}

export interface CreateOrderPayload {
  items: CreateOrderItem[];
}

export interface Order {
  id: string;
  status: string;
  subtotal: string;
  total: string;
  createdAt: string;
}
