import { prisma } from "../lib/prisma";

export const getProducts = async () => {
  return prisma.product.findMany({
    orderBy: {
      name: "asc",
    },
  });
};
