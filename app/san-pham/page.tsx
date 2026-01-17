import { ProductGrid } from "@/components/products/ProductGrid";

export default function ProductsPage() {
  return (
    <main className="bg-[#f3f3f3]">
      {/* Hero nhỏ */}
      <section className="w-full bg-[#f6f4ef] border-b border-black/5">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900">
            Sản phẩm
          </h1>
          <p className="mt-2 text-sm md:text-base text-neutral-700/70 max-w-2xl">
            Chọn sản phẩm phù hợp với câu chuyện của bạn — Lumina gợi ý theo nhu cầu, chất tóc và routine.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <ProductGrid />
      </section>
    </main>
  );
}
