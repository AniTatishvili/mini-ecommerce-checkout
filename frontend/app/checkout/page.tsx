"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { ArrowLeft, ShoppingBag, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";

import { Card } from "@/components/ui/card";
import { CartSummary } from "@/components/ui/cart/cart-summary";

import { useCartStore } from "@/store/cart.store";
import { useCreateOrder } from "@/hooks/use-create-order";

import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const { mutate, isPending } = useCreateOrder();

  const subtotal =
    items.reduce(
      (total, item) =>
        total + Math.round(Number(item.product.price) * 100) * item.quantity,
      0,
    ) / 100;

  const handlePlaceOrder = () => {
    if (!items.length || isPending) return;

    const payload = {
      items: items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      })),
    };

    mutate(payload, {
      onSuccess: (order) => {
        clearCart();

        toast.success("Order placed successfully!");

        router.replace(
          `/order-success?orderId=${encodeURIComponent(order.id)}`,
        );
      },

      onError: (error) => {
        const message = isAxiosError(error)
          ? error.response?.data?.message
          : undefined;

        toast.error(
          typeof message === "string"
            ? message
            : "Failed to place order. Please try again.",
        );
      },
    });
  };

  if (!items.length) {
    return (
      <main className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-24">
        <ShoppingBag className="size-16 text-muted-foreground" />

        <h1 className="text-2xl font-bold">Your cart is empty</h1>

        <p className="text-muted-foreground">
          Add some products before checking out.
        </p>

        <Link href="/" className={buttonVariants()}>
          Browse products
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Link
        href="/cart"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to cart
      </Link>

      <h1 className="mb-2 text-3xl font-bold">Checkout</h1>

      <p className="mb-8 text-muted-foreground">
        Review your items and confirm your order.
      </p>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Order Items</h2>

          {items.map(({ product, quantity }) => (
            <Card
              key={product.id}
              className="flex flex-row items-center gap-4 p-4"
            >
              <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
                <Image
                  src={product.imageUrl || "/products/placeholder.svg"}
                  alt={product.name}
                  fill
                  sizes="80px"
                  className="object-contain p-2"
                />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold">{product.name}</h3>

                <p className="text-sm text-muted-foreground">
                  Quantity: {quantity}
                </p>

                <p className="text-sm text-muted-foreground">
                  {formatPrice(product.price)} each
                </p>
              </div>

              <p className="font-semibold">
                {formatPrice(Number(product.price) * quantity)}
              </p>
            </Card>
          ))}

          <div className="flex items-center gap-3 rounded-lg border p-4">
            <ShieldCheck className="size-5 shrink-0 text-green-600" />

            <p className="text-sm text-muted-foreground">
              Product availability and prices are validated when you place your
              order.
            </p>
          </div>
        </section>

        <aside>
          <CartSummary subtotal={subtotal}>
            <Button
              className="w-full"
              onClick={handlePlaceOrder}
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Placing order...
                </>
              ) : (
                "Place order"
              )}
            </Button>

            <Link
              href="/cart"
              className={buttonVariants({
                variant: "ghost",
                className: "w-full",
              })}
            >
              Edit cart
            </Link>
          </CartSummary>
        </aside>
      </div>
    </main>
  );
}
