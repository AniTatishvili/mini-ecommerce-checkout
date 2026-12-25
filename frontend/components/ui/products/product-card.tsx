"use client";

import Image from "next/image";
import { ShoppingCart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product.types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const isOutOfStock = product.stock === 0;

  return (
    <Card className="overflow-hidden py-0 transition-shadow hover:shadow-lg">
      <div className="relative aspect-square bg-muted">
        <Image
          src={product.imageUrl || "/products/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-6"
        />

        <Badge
          variant={isOutOfStock ? "destructive" : "secondary"}
          className="absolute right-3 top-3"
        >
          {isOutOfStock ? "Out of stock" : "In stock"}
        </Badge>
      </div>

      <CardContent className="space-y-3">
        <h2 className="text-lg font-semibold">{product.name}</h2>

        <p className="min-h-10 text-sm text-muted-foreground">
          {product.description}
        </p>

        <p className="text-2xl font-bold">{formatPrice(product.price)}</p>

        <p className="text-xs text-muted-foreground">
          {product.stock} available
        </p>
      </CardContent>

      <CardFooter className="pb-5">
        <Button
          className="w-full"
          disabled={isOutOfStock}
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart className="mr-2 size-4" />

          {isOutOfStock ? "Out of stock" : "Add to cart"}
        </Button>
      </CardFooter>
    </Card>
  );
}
