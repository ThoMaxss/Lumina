import Image from "next/image";
import Link from "next/link";
import { featured } from "@/data/featured";

function money(n: number) {
  return `$${n.toFixed(2)}`;
}

export function Featured() {
  return (
    <section className="w-full">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-neutral-900">Sản phẩm nổi bật</h2>

        <Link
          href="/san-pham"
          className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 transition"
        >
          View All <span aria-hidden>›</span>
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
        {featured.map((p) => (
          <article key={p.id} className="group">
            <div className="relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
              {/* badge */}
              {typeof p.sale === "number" && (
                <div className="absolute left-3 top-3 z-10 rounded-full bg-neutral-900/80 px-3 py-1 text-xs font-semibold text-white">
                  -{p.sale}%
                </div>
              )}

              {/* image */}
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* plus button */}
              <button
                type="button"
                aria-label="Add to cart"
                className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-lg text-neutral-800 shadow-sm ring-1 ring-black/10 hover:bg-white transition"
              >
                +
              </button>
            </div>

            <div className="mt-4 text-center">
              <div className="text-sm font-medium text-neutral-900">{p.name}</div>
              <div className="mt-1 flex items-center justify-center gap-2 text-sm">
                {p.oldPrice && (
                  <span className="text-neutral-400 line-through">{money(p.oldPrice)}</span>
                )}
                <span className="text-neutral-900">{money(p.price)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
