"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Trash2, Minus, Plus } from "lucide-react";

import { useCartStore } from "@/store/cart.store";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const subtotal = items.reduce(
    (total, item) => total + Number(item.product.price) * item.quantity,
    0,
  );

  if (!items.length) {
    return (
      <main className="flex flex-col items-center gap-4 py-24">
        <ShoppingCart className="size-16 text-muted-foreground" />

        <h1 className="text-2xl font-bold">Your cart is empty</h1>

        <p className="text-muted-foreground">
          Add some products to get started.
        </p>

        <Link href="/" className={buttonVariants()}>
          Browse products
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
        <div className="space-y-4">
          {items.map(({ product, quantity }) => (
            <Card
              key={product.id}
              className="flex flex-row flex-wrap items-center gap-4 p-4"
            >
              <div className="relative size-24 shrink-0 rounded-lg bg-muted">
                <Image
                  src={product.imageUrl || "/products/placeholder.svg"}
                  alt={product.name}
                  fill
                  sizes="96px"
                  className="object-contain p-2"
                />
              </div>

              <div className="flex-1">
                <h2 className="font-semibold">{product.name}</h2>

                <p className="text-sm text-muted-foreground">
                  {formatPrice(product.price)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                >
                  <Minus className="size-4" />
                </Button>

                <span>{quantity}</span>

                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Increase quantity"
                  disabled={quantity >= product.stock}
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                >
                  <Plus className="size-4" />
                </Button>
              </div>

              <p className="font-semibold">
                {formatPrice(Number(product.price) * quantity)}
              </p>

              <Button
                variant="ghost"
                size="icon"
                aria-label="Remove product"
                onClick={() => removeItem(product.id)}
              >
                <Trash2 className="size-4 text-red-500" />
              </Button>
            </Card>
          ))}
        </div>

        <Card className="h-fit space-y-5 p-6">
          <h2 className="text-xl font-bold">Order Summary</h2>

          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="flex justify-between border-t pt-4 text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <Link
            href="/checkout"
            className={buttonVariants({
              className: "w-full",
            })}
          >
            Proceed to checkout
          </Link>

          <Link
            href="/"
            className={buttonVariants({
              variant: "outline",
              className: "w-full",
            })}
          >
            Continue shopping
          </Link>
        </Card>
      </div>
    </main>
  );
}
