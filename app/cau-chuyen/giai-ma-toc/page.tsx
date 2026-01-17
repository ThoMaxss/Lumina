"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { experts } from "@/data/experts";

const THICKNESS = [
  { label: "Mỏng", value: "thin" },
  { label: "Trung bình", value: "normal" },
  { label: "Dày", value: "thick" },
];

const NATURAL_HAIR = [
  { label: "Mỏng", value: "thin" },
  { label: "Trung bình", value: "normal" },
  { label: "Dày", value: "thick" },
];

function ChoiceCard({
  label,
  active,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "group w-full rounded-2xl bg-[#DDE6D5] px-4 py-4 ring-1 transition text-left",
        active ? "ring-black/15" : "ring-black/5 hover:ring-black/10",
      ].join(" ")}
    >
      <div className="flex items-center gap-2 text-[12px] text-neutral-800/80">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-black/20" />
        <span>{label}</span>
      </div>

      <div className="mt-3 h-20 rounded-xl bg-white/40 ring-1 ring-black/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-80">
          <svg viewBox="0 0 200 120" className="h-full w-full">
            <path
              d="M60,110 C60,70 80,40 120,10"
              fill="none"
              stroke="rgba(0,0,0,0.18)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </button>
  );
}

function ExpertCard({
  name,
  href,
}: {
  name: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center"
      aria-label={`Chat với ${name}`}
      title={`Chat với ${name}`}
    >
      <div className="h-[110px] w-[110px] rounded-full bg-[#D9D9D9]/70 ring-1 ring-black/5 shadow-sm transition group-hover:shadow-md group-hover:ring-black/10" />
      <div className="mt-4 text-[12px] text-neutral-800/75 group-hover:text-neutral-900 transition">
        {name}
      </div>
      <div className="mt-1 text-[11px] text-neutral-600/60 opacity-0 group-hover:opacity-100 transition">
        Nhấn để chat →
      </div>
    </Link>
  );
}

export default function GiaiMaTocPage() {
  const chapter1Ref = useRef<HTMLDivElement | null>(null);
  const chapter2Ref = useRef<HTMLDivElement | null>(null);

  const scrollToChapter1 = () => {
    chapter1Ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToChapter2 = () => {
    chapter2Ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="bg-[#f3f3f3]">
      {/* HERO (IMAGE FULL + TEXT OVERLAY) */}
      <section className="relative w-full overflow-hidden bg-[#E9D0B6]">
        <div className="relative h-[420px] md:h-[620px]">
          <Image
            src="/hair-hero.png"
            alt="Hair hero"
            fill
            priority
            className="object-cover object-[70%_30%]"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#E9D0B6]/95 via-[#E9D0B6]/70 to-transparent" />

          <div className="absolute inset-0">
            <div className="mx-auto max-w-6xl px-2 h-full flex items-center">
              <div className="max-w-xl">
                <h1 className="text-2xl md:text-[32px] font-extrabold tracking-tight text-neutral-900">
                  Nuôi dưỡng mái tóc của bạn
                </h1>

                <p className="mt-3 text-sm md:text-[14px] leading-6 text-neutral-800/75">
                  Có những ngày tóc bết nhanh, khô xơ, gãy rụng... khiến bạn thấy tự
                  tin mà không biết bắt đầu từ đâu. Lumina ở đây lắng nghe và đồng
                  hành cùng bạn. Chỉ cần vài lựa chọn nhỏ, tụi mình sẽ gợi ý routine
                  và sản phẩm phù hợp nhất với tình trạng của bạn.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToChapter1}
                    className="inline-flex items-center justify-center rounded-full bg-[#86A77A] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#7b9d70] transition"
                  >
                    BẮT ĐẦU CHIA SẺ
                  </button>

                  <button
                    type="button"
                    onClick={scrollToChapter2}
                    className="inline-flex items-center justify-center rounded-full bg-white/60 px-6 py-2.5 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 hover:bg-white transition"
                  >
                    Liên hệ chuyên gia
                  </button>

                  <Link
                    href="/cau-chuyen"
                    className="text-sm font-semibold text-neutral-900/70 hover:text-neutral-900 transition"
                  >
                    Quay lại
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 1 */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <div
          ref={chapter1Ref}
          className="rounded-2xl bg-[#e9e9e9] p-6 md:p-8 ring-1 ring-black/5"
        >
          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10 items-stretch">
            <aside className="rounded-2xl bg-[#DDE6D5] p-5 md:p-6 ring-1 ring-black/5">
              <div className="text-sm font-extrabold tracking-wide text-[#3b5a35]">
                CHƯƠNG 1.
              </div>
              <div className="mt-1 text-lg font-extrabold text-neutral-900">
                Nền tảng mái tóc
              </div>

              <p className="mt-4 text-sm leading-6 text-neutral-800/70">
                Mình bắt đầu từ điều cơ bản nhất nhé: chất tóc của bạn. Khi hiểu tóc
                bạn mỏng hay dày, Lumina sẽ gợi ý sản phẩm vừa đủ “nhẹ”, không làm tóc
                bạn bị nặng hay bết.
              </p>
            </aside>

            <div className="space-y-10">
              <div>
                <div className="text-sm font-semibold text-neutral-900 text-center">
                  Tóc của bạn dày như nào?
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {THICKNESS.map((o) => (
                    <ChoiceCard key={o.value} label={o.label} />
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-neutral-900 text-center">
                  Kết cấu tóc tự nhiên của bạn là gì?
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {NATURAL_HAIR.map((o) => (
                    <ChoiceCard key={o.value} label={o.label} />
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <div className="text-xs text-neutral-700/70">
                  Nếu bạn muốn có thể chia sẻ cho Lumina về nền tảng tóc của bạn nhé
                </div>

                <div className="mt-2 rounded-2xl bg-white/60 ring-1 ring-black/5 p-4">
                  <textarea
                    placeholder="Text ..."
                    className="w-full min-h-[90px] bg-transparent outline-none text-sm text-neutral-800 placeholder:text-neutral-400 resize-none"
                  />
                </div>
              </div>

              {/* Luồng 1: tiếp tục -> khảo sát */}
              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={scrollToChapter2}
                  className="inline-flex items-center justify-center rounded-full bg-white/60 px-6 py-2.5 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 hover:bg-white transition"
                >
                  Liên hệ chuyên gia
                </button>

                <Link
                  href="/cau-chuyen/giai-ma-toc/khao-sat"
                  className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-black transition"
                >
                  Tiếp tục →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2 */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div
          ref={chapter2Ref}
          className="rounded-[21px] bg-[#f6f4ef] p-6 md:p-8 ring-1 ring-black/5"
        >
          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10 items-stretch">
            <aside className="rounded-[21px] bg-[#DDE6D5] p-5 md:p-6">
              <div className="text-sm font-extrabold tracking-wide text-[#3b5a35]">
                CHƯƠNG 2.
              </div>
              <div className="mt-1 text-lg font-extrabold text-neutral-900">
                Chia sẻ vấn đề
              </div>

              <p className="mt-4 text-sm leading-6 text-neutral-800/70">
                Sau khi biết được nền tảng tóc của bạn, tụi mình mong rằng bạn có thể
                chia sẻ thêm câu chuyện của bạn để mình cùng nhau tìm ra giải pháp nhé.
              </p>
            </aside>

            <div className="min-w-0">
              <div className="text-sm font-semibold text-neutral-900">
                Liên hệ chuyên gia
              </div>
              <p className="mt-1 text-sm leading-6 text-neutral-800/70 max-w-[560px]">
                Nếu bạn có những vấn đề khó giải quyết thì tụi mình có những chuyên gia
                có thể lắng nghe chi tiết hơn về câu chuyện của bạn nhé.
              </p>

              {/* Click expert -> route chat */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-12 justify-items-center">
                {experts.map((e) => (
                  <ExpertCard
                    key={e.id}
                    name={e.name}
                    href={`/cau-chuyen/giai-ma-toc/chuyen-gia/${e.slug}`}
                  />
                ))}
              </div>

              {/* Chat context note (optional) */}
              <div className="mt-14">
                <div className="text-xs text-neutral-700/70">
                  Bạn có thể nhập trước nội dung muốn hỏi, rồi chọn chuyên gia để bắt đầu chat
                </div>

                <div className="mt-3 rounded-[18px] bg-[#EFEDE6] ring-1 ring-black/5 p-4">
                  <textarea
                    placeholder="Text ..."
                    className="w-full min-h-[110px] bg-transparent outline-none text-sm text-neutral-800 placeholder:text-neutral-400 resize-none"
                  />
                </div>
              </div>

              {/* Không có nút Hoàn tất nữa, vì chọn chuyên gia là đi chat */}
              <div className="mt-8 flex justify-end">
                <span className="text-xs text-neutral-600/70">
                  Chọn 1 chuyên gia bên trên để tiếp tục →
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
