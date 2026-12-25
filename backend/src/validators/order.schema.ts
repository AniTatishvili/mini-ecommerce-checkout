import { z } from "zod";

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().uuid(),
        quantity: z.number().int().positive().max(1000),
      }),
    )
    .min(1, "Cart cannot be empty")
    .max(100)
    .refine(
      (items) =>
        new Set(items.map((item) => item.productId)).size === items.length,
      {
        message: "Duplicate products are not allowed",
      },
    ),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
