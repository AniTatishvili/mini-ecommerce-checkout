import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface OrderSuccessPageProps {
  searchParams: Promise<{
    orderId?: string;
  }>;
}

async function OrderSuccessContent({ searchParams }: OrderSuccessPageProps) {
  const { orderId } = await searchParams;

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center px-4">
      <Card className="w-full items-center space-y-5 p-10 text-center">
        <CheckCircle2 className="size-20 text-green-600" />

        <h1 className="text-3xl font-bold">
          {orderId ? "Order placed!" : "Order confirmation"}
        </h1>

        <p className="text-muted-foreground">
          {orderId
            ? "Thank you for your purchase."
            : "No order reference was provided."}
        </p>

        {orderId && (
          <div className="w-full rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">Order reference</p>

            <p className="mt-2 break-all font-mono text-sm">{orderId}</p>
          </div>
        )}

        <Link
          href="/"
          className={buttonVariants({
            className: "w-full",
          })}
        >
          Continue shopping
        </Link>
      </Card>
    </main>
  );
}

export default function OrderSuccessPage({
  searchParams,
}: OrderSuccessPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          Loading order details...
        </div>
      }
    >
      <OrderSuccessContent searchParams={searchParams} />
    </Suspense>
  );
}
