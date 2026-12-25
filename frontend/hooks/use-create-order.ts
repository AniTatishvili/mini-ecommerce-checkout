"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { orderService } from "@/services/order.service";

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: orderService.createOrder,

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}
