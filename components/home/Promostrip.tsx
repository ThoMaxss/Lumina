import Image from "next/image";

type PromoItem = {
  id: string;
  name: string;
  image: string;
  discount: number; // 15 -> "-15%"
  priceOld: number;
  priceNew: number;
};

const PROMOS: PromoItem[] = [
  {
    id: "p1",
    name: "Vitamin C Serum",
    image: "/promo-1.png",
    discount: 13,
    priceOld: 280,
    priceNew: 243,
  },
  {
    id: "p2",
    name: "Hydrating Cream",
    image: "/promo-2.png",
    discount: 15,
    priceOld: 350,
    priceNew: 297.5,
  },
  {
    id: "p3",
    name: "Gentle Cleanser",
    image: "/promo-3.png",
    discount: 20,
    priceOld: 240,
    priceNew: 192,
  },
  {
    id: "p4",
    name: "Brightening Toner",
    image: "/promo-4.png",
    discount: 18,
    priceOld: 290,
    priceNew: 237.8,
  },
];

function money(n: number) {
  return `$${n.toFixed(2)}`;
}

export function Promostrip() {
  return (
    <section className="w-full">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-[22px] md:text-[26px] font-extrabold tracking-tight text-neutral-800">
          Đừng bỏ lỡ những khuyến mãi này
        </h2>

        <button className="hidden md:inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-800 ring-1 ring-black/10 hover:ring-black/20 hover:bg-neutral-50 transition">
          Xem thêm
          <span aria-hidden>→</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
        {PROMOS.map((p) => (
          <article
            key={p.id}
            className="group rounded-2xl bg-transparent"
          >
            {/* IMAGE */}
            <div className="relative overflow-hidden rounded-2xl bg-neutral-200 ring-1 ring-black/5 shadow-sm">
              <div className="relative aspect-4/3">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* discount pill */}
              <div className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                -{p.discount}%
              </div>

              {/* quick action button (icon) */}
              <button
                aria-label="Xem nhanh"
                className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-neutral-700 ring-1 ring-black/10 shadow-sm backdrop-blur hover:bg-white transition"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="opacity-90"
                >
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* TEXT */}
            <div className="mt-3 flex flex-col items-center text-center">
              <div className="text-[13px] md:text-sm font-medium text-neutral-800">
                {p.name}
              </div>

              <div className="mt-1 flex items-center gap-2 text-[12px] md:text-[13px]">
                <span className="text-neutral-400 line-through">
                  {money(p.priceOld)}
                </span>
                <span className="text-neutral-700 font-semibold">
                  {money(p.priceNew)}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile "Xem thêm" */}
      <div className="mt-6 md:hidden">
        <button className="w-full rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-800 ring-1 ring-black/10 hover:bg-neutral-50 transition">
          Xem thêm →
        </button>
      </div>
    </section>
  );
}
