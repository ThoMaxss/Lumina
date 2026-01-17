import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

function formatVND(v: number) {
  return v.toLocaleString("vi-VN") + "₫";
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link
      href={`/san-pham/${p.slug}`}
      className="group overflow-hidden rounded-2xl bg-white/60 ring-1 ring-black/5 shadow-sm hover:shadow-md transition"
    >
      <div className="relative aspect-[4/3] bg-neutral-200">
        <Image
          src={p.image}
          alt={p.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
      </div>

      <div className="p-4">
        <div className="text-xs text-neutral-700/70">{p.brand}</div>
        <div className="mt-1 text-[15px] font-semibold text-neutral-900 line-clamp-1">
          {p.name}
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="text-sm font-bold text-neutral-900">{formatVND(p.price)}</div>
          <span className="text-xs text-neutral-700/70 group-hover:text-neutral-900 transition">
            Xem →
          </span>
        </div>

        {!!p.tags?.length && (
          <div className="mt-3 flex flex-wrap gap-2">
            {p.tags.slice(0, 2).map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#DDE6D5] px-3 py-1 text-[11px] text-neutral-800/80 ring-1 ring-black/5"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
