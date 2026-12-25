import type { ReactNode } from "react";
import Link from "next/link";

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

interface CartSummaryProps {
  subtotal: number;
  children?: ReactNode;
}

export function CartSummary({ subtotal, children }: CartSummaryProps) {
  return (
    <Card className="space-y-5 p-6">
      <h2 className="text-xl font-semibold">Order Summary</h2>

      <div className="flex justify-between text-sm">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      <div className="flex justify-between text-sm">
        <span>Shipping</span>
        <span>Free</span>
      </div>

      <Separator />

      <div className="flex justify-between text-lg font-bold">
        <span>Total</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      {children ?? (
        <>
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
              variant: "ghost",
              className: "w-full",
            })}
          >
            Continue shopping
          </Link>
        </>
      )}
    </Card>
  );
}
