import { Prisma } from "@prisma/client";

import { prisma } from "../lib/prisma";
import { AppError } from "../lib/app-error";
import { CreateOrderInput } from "../validators/order.schema";

export const createOrder = async (data: CreateOrderInput) => {
  return prisma.$transaction(
    async (tx) => {
      const items = [...data.items].sort((a, b) =>
        a.productId.localeCompare(b.productId),
      );

      let subtotal = new Prisma.Decimal(0);

      const orderItems = [];

      for (const item of items) {
        const product = await tx.product.findUnique({
          where: {
            id: item.productId,
          },
        });

        if (!product) {
          throw new AppError(404, "Product not found");
        }

        const updatedProduct = await tx.product.updateMany({
          where: {
            id: product.id,
            stock: {
              gte: item.quantity,
            },
          },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });

        if (updatedProduct.count === 0) {
          throw new AppError(409, `Insufficient stock for ${product.name}`);
        }

        const itemTotal = product.price.mul(item.quantity);

        subtotal = subtotal.add(itemTotal);

        orderItems.push({
          productId: product.id,
          quantity: item.quantity,
          unitPrice: product.price,
        });
      }

      return tx.order.create({
        data: {
          subtotal,
          total: subtotal,
          status: "CONFIRMED",
          items: {
            create: orderItems,
          },
        },
        include: {
          items: true,
        },
      });
    },
    {
      maxWait: 10000,
      timeout: 15000,
    },
  );
};

export const getOrderById = async (id: string) => {
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!order) {
    throw new AppError(404, "Order not found");
  }

  return order;
};
