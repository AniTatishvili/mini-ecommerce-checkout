"use client";

import { toast } from "sonner";

import { useProducts } from "@/hooks/use-products";
import { useCartStore } from "@/store/cart.store";

import { ProductCard } from "./product-card";
import { ProductSkeleton } from "./product-skeleton";
import { Button } from "@/components/ui/button";

import type { Product } from "@/types/product.types";

export function ProductList() {
  const { data: products, isPending, isError, refetch } = useProducts();

  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (product: Product) => {
    const existingItem = useCartStore
      .getState()
      .items.find((item) => item.product.id === product.id);

    const quantity = existingItem?.quantity ?? 0;

    if (quantity >= product.stock) {
      toast.error("Not enough stock available");
      return;
    }

    addItem(product);

    toast.success(`${product.name} added to cart`);
  };

  if (isPending) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-4 py-20">
        <p className="text-muted-foreground">Failed to load products.</p>

        <Button onClick={() => refetch()}>Try again</Button>
      </div>
    );
  }

  if (!products?.length) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        No products available.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
        />
      ))}
    </div>
  );
}
