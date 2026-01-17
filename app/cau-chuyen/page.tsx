"use client";

import Image from "next/image";
import Link from "next/link";

const ACTIONS = [
  { title: "Giải mã làn da", desc: "Tìm routine phù hợp với da bạn.", href: "/cau-chuyen/giai-ma-da", image: "/cat-1.png" },
  { title: "Giải mã mái tóc", desc: "Chọn sản phẩm không làm nặng tóc.", href: "/cau-chuyen/giai-ma-toc", image: "/cat-2.png" },
  { title: "Tìm kem nền chuẩn da", desc: "Gợi ý tone và finish hợp.", href: "/cau-chuyen/kem-nen", image: "/cat-3.png" },
  { title: "Kiểm tra routine của bạn", desc: "Soát lại các bước skincare.", href: "/cau-chuyen/routine-check", image: "/promo-1.png" },
  { title: "Chọn mẫu dùng thử", desc: "Son/má hồng hợp undertone.", href: "/cau-chuyen/mau-dung-thu", image: "/promo-2.png" },
  { title: "Khám phá xu hướng", desc: "Những item đang hot.", href: "/cau-chuyen/xu-huong", image: "/promo-3.png" },
  { title: "Chọn mùi hương “chân ái”", desc: "Gợi ý theo vibe của bạn.", href: "/cau-chuyen/mui-huong", image: "/promo-4.png" },
  { title: "Thử makeup ngay", desc: "Gợi ý layout makeup nhanh.", href: "/cau-chuyen/makeup", image: "/background.png" },
];


export default function StoryPage() {
  return (
    <main className="bg-[#f3f3f3]">
      {/* HERO */}
      <section className="relative w-full overflow-hidden">
        <div className="relative h-[420px] md:h-[520px]">
          <Image src="/background.png" alt="Your Story" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="mx-auto max-w-6xl px-4">
          <div className="-mt-16 md:-mt-20 rounded-2xl bg-white/70 backdrop-blur-md shadow-sm ring-1 ring-black/5 px-6 py-7 md:px-10 md:py-9 text-center">
            <h1 className="text-2xl md:text-3xl font-extrabold text-neutral-900">Your Story</h1>
            <p className="mt-2 text-sm md:text-base text-neutral-700/80 leading-6 max-w-3xl mx-auto">
              Vẻ đẹp không đến từ việc hoàn hảo, mà từ việc bạn đủ quan tâm để lắng nghe cơ
              thể mình. Hãy để Lumina đồng hành cùng bạn qua những dấu hiệu nhỏ mình đang gặp
              phải. Từ câu chuyện đó, chúng mình sẽ cá nhân hoá gợi ý sản phẩm và cách chăm
              sóc phù hợp nhất để bạn tự tin theo cách của riêng bạn.
            </p>
            <button className="mt-5 inline-flex items-center justify-center rounded-full bg-[#86A77A] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#7b9d70] transition">
              BẮT ĐẦU CHIA SẺ
            </button>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-16">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-900">
            Bạn muốn Lumina giúp gì hôm nay?
          </h2>
          <p className="mt-2 text-sm text-neutral-700/70">
            Chọn một mục để bắt đầu — Lumina sẽ gợi ý theo đúng nhu cầu của bạn
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {ACTIONS.map((a) => (
            <Link
              key={a.title}
              href={a.href}
              className="group rounded-2xl bg-white/60 ring-1 ring-black/5 hover:bg-white transition text-left overflow-hidden block"
            >
              <div className="relative h-[220px] md:h-[240px] bg-neutral-200">
                <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>

              <div className="p-4">
                <div className="text-sm font-semibold text-neutral-900">{a.title}</div>
                <div className="mt-1 text-xs text-neutral-600/80 leading-5">{a.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
