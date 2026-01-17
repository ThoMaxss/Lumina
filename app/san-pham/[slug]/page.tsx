import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

function formatVND(v: number) {
  return v.toLocaleString("vi-VN") + "₫";
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Next mới: params là Promise -> phải await
  const { slug } = await params;

  const p = products.find((x) => x.slug === slug);
  if (!p) return notFound();

  return (
    <main className="bg-[#f3f3f3]">
      <section className="mx-auto max-w-6xl px-4 py-10">
        <Link href="/san-pham" className="text-sm text-neutral-700/70 hover:text-neutral-900">
          ← Quay lại Sản phẩm
        </Link>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-200 ring-1 ring-black/5">
            <Image src={p.image} alt={p.name} fill className="object-cover" />
          </div>

          <div className="rounded-2xl bg-white/70 ring-1 ring-black/5 p-6">
            <div className="text-sm text-neutral-700/70">{p.brand}</div>
            <h1 className="mt-2 text-2xl md:text-3xl font-extrabold text-neutral-900">
              {p.name}
            </h1>

            <div className="mt-3 text-lg font-bold text-neutral-900">{formatVND(p.price)}</div>

            {p.desc && (
              <p className="mt-4 text-sm leading-6 text-neutral-800/70">{p.desc}</p>
            )}

            {!!p.tags?.length && (
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#DDE6D5] px-3 py-1 text-[12px] text-neutral-800/80 ring-1 ring-black/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 flex gap-3">
              <button className="rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-black transition">
                Thêm vào giỏ
              </button>
              <button className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 hover:ring-black/20 transition">
                Mua ngay
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
