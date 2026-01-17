import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function ProductGrid() {
  return (
    <div className="space-y-6">
      {/* filter bar (nhẹ, luxury) */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-neutral-700/70">
          Hiển thị <span className="font-semibold text-neutral-900">{products.length}</span> sản phẩm
        </div>

        <div className="flex items-center gap-3">
          <input
            placeholder="Tìm sản phẩm..."
            className="h-10 w-full sm:w-[260px] rounded-full bg-white/70 ring-1 ring-black/5 px-4 text-sm outline-none focus:ring-black/10"
          />
          <select className="h-10 rounded-full bg-white/70 ring-1 ring-black/5 px-4 text-sm outline-none focus:ring-black/10">
            <option>Mới nhất</option>
            <option>Giá tăng dần</option>
            <option>Giá giảm dần</option>
          </select>
        </div>
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}
