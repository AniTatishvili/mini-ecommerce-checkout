import Link from "next/link";
import { ShoppingCart, ShoppingBag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <ShoppingBag className="size-6" />
          TechStore.
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/" className="hidden text-sm font-medium sm:block">
            Products
          </Link>

          <Link href="/cart" className={buttonVariants({ variant: "outline" })}>
            <ShoppingCart className="size-4" />
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
}
