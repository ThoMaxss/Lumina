"use client";

import Image from "next/image";
import { useState } from "react";

const CATALOGUES = [
  { src: "/catalogue-1.png", alt: "Catalogue 1" },
  { src: "/catalogue-2.png", alt: "Catalogue 2" },
  { src: "/catalogue-3.png", alt: "Catalogue 3" },
];

export function Catalog() {
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((i) => (i - 1 + CATALOGUES.length) % CATALOGUES.length);
  const next = () => setIdx((i) => (i + 1) % CATALOGUES.length);

  const item = CATALOGUES[idx];

  return (
    <section className="w-full overflow-hidden rounded-lg bg-[#E7E7E7]">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* LEFT */}
        <div className="relative flex items-center justify-center bg-[#E7E7E7] px-6 py-10 md:px-12">
          <div className="relative">
            <div className="relative h-75 w-55 md:h-90 md:w-65">
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                fill
                priority
                className="object-cover rounded-md"
              />
            </div>

            {/* arrows */}
            <button
              onClick={prev}
              aria-label="Previous catalogue"
              className="absolute -left-14 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/70 text-2xl text-neutral-700 ring-1 ring-black/10 hover:bg-white transition"
            >
              ‹
            </button>

            <button
              onClick={next}
              aria-label="Next catalogue"
              className="absolute -right-14 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/70 text-2xl text-neutral-700 ring-1 ring-black/10 hover:bg-white transition"
            >
              ›
            </button>

            {/* dots */}
            <div className="mt-4 flex justify-center gap-2">
              {CATALOGUES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Go to catalogue ${i + 1}`}
                  className={[
                    "h-2 w-2 rounded-full transition",
                    i === idx ? "bg-neutral-800" : "bg-neutral-400/40 hover:bg-neutral-500/60",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-[#DDE6D5] px-8 py-10 md:px-12 md:py-12 flex flex-col justify-center">
          <h2 className="text-3xl md:text-[34px] font-extrabold tracking-tight text-neutral-800">
            E-Catalogue
          </h2>

          <p className="mt-4 text-[15px] leading-7 text-neutral-700/90 max-w-xl">
            Từ công thức đột phá đến các sản phẩm chăm sóc da hiệu quả, mỹ phẩm màu sắc tươi
            tắn, thực phẩm bổ sung hỗ trợ sức khoẻ để sử dụng và bao bì hiện đại — tất cả sản
            phẩm đến từ Lumina đều được thiết kế với một lý do duy nhất: hỗ trợ mọi người trên
            hành trình chăm sóc sức khỏe.
          </p>

          <button className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-[#cfd9c6] px-6 py-2.5 text-sm font-semibold text-neutral-800 hover:bg-[#c2cfb8] transition">
            Xem toàn bộ Catalogue <span className="text-base">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
