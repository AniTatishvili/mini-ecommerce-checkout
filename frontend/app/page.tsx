import { ProductList } from "@/components/ui/products/product-list";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="mb-10 space-y-3">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Tech essentials
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Explore our products
        </h1>

        <p className="text-muted-foreground">
          Discover quality technology for your everyday needs.
        </p>
      </section>

      <ProductList />
    </main>
  );
}
