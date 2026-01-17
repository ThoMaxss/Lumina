"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type StoryKey = "hair" | null;

export default function HairStoryClient() {
  const [selected, setSelected] = useState<StoryKey>(null);

  return (
    <main className="bg-[#f3f3f3]">
      {/* Top spacing dưới header */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16">
        {/* Nếu chưa chọn story -> màn chọn chủ đề */}
        {!selected ? (
          <StoryPicker onPick={setSelected} />
        ) : (
          <HairStoryTwoScreens onBack={() => setSelected(null)} />
        )}
      </section>
    </main>
  );
}

function StoryPicker({ onPick }: { onPick: (k: StoryKey) => void }) {
  return (
    <section className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900">
          Câu chuyện của bạn
        </h1>
        <p className="mt-3 text-neutral-600">
          Chọn một hành trình để Lumina gợi ý theo nhu cầu của bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button
          onClick={() => onPick("hair")}
          className="group rounded-2xl bg-white/70 ring-1 ring-black/5 overflow-hidden text-left hover:bg-white transition"
        >
          <div className="relative aspect-[4/3]">
            <Image
              src="/story-hair-cover.png"
              alt="Chăm sóc tóc"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="p-5">
            <div className="text-lg font-semibold text-neutral-900 group-hover:opacity-90 transition">
              Chăm sóc tóc
            </div>
            <div className="mt-2 text-sm text-neutral-600 leading-6">
              Giải mã tình trạng tóc & nhận gợi ý sản phẩm phù hợp.
            </div>
          </div>
        </button>

        {/* 2 card còn lại (placeholder) */}
        <div className="rounded-2xl bg-white/50 ring-1 ring-black/5 p-5 opacity-60">
          <div className="text-lg font-semibold">Chăm sóc da</div>
          <div className="mt-2 text-sm text-neutral-600">Sắp cập nhật…</div>
        </div>

        <div className="rounded-2xl bg-white/50 ring-1 ring-black/5 p-5 opacity-60">
          <div className="text-lg font-semibold">Makeup</div>
          <div className="mt-2 text-sm text-neutral-600">Sắp cập nhật…</div>
        </div>
      </div>
    </section>
  );
}

/** 2 màn hình giống ảnh: Screen 1 (giới thiệu + chương) & Screen 2 (quiz + kết quả) */
function HairStoryTwoScreens({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState<1 | 2>(1);

  return (
    <section className="space-y-10">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="rounded-full bg-white/70 ring-1 ring-black/10 px-4 py-2 text-sm text-neutral-800 hover:bg-white transition"
        >
          ← Quay lại
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep(1)}
            className={[
              "rounded-full px-4 py-2 text-sm ring-1 ring-black/10 transition",
              step === 1 ? "bg-neutral-900 text-white" : "bg-white/70 hover:bg-white",
            ].join(" ")}
          >
            Màn 1
          </button>
          <button
            onClick={() => setStep(2)}
            className={[
              "rounded-full px-4 py-2 text-sm ring-1 ring-black/10 transition",
              step === 2 ? "bg-neutral-900 text-white" : "bg-white/70 hover:bg-white",
            ].join(" ")}
          >
            Màn 2
          </button>
        </div>
      </div>

      {step === 1 ? <HairScreenOne onNext={() => setStep(2)} /> : <HairScreenTwo onPrev={() => setStep(1)} />}
    </section>
  );
}

/** ===== SCREEN 1 (bên trái ảnh) ===== */
function HairScreenOne({ onNext }: { onNext: () => void }) {
  return (
    <section className="space-y-10">
      {/* Hero intro */}
      <div className="rounded-2xl bg-white/70 ring-1 ring-black/5 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900">
              Nuôi dưỡng mái tóc của bạn
            </h2>
            <p className="mt-4 text-neutral-600 leading-7">
              Chia sẻ một chút về tình trạng tóc hiện tại để Lumina gợi ý routine phù hợp.
              Mục tiêu là chăm sóc nhẹ nhàng, đều đặn và “đúng vấn đề”.
            </p>

            <button
              onClick={onNext}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#6f8f63] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition"
            >
              Bắt đầu chia sẻ →
            </button>
          </div>

          <div className="relative min-h-[280px] lg:min-h-[360px]">
            <Image
              src="/story-hair-hero.png"
              alt="Hair hero"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Chương 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <aside className="rounded-2xl bg-[#dfe9d8] ring-1 ring-black/5 p-6">
          <div className="text-xs tracking-widest text-neutral-700/70">CHƯƠNG 1</div>
          <div className="mt-2 text-lg font-semibold text-neutral-900">Nền tảng mái tóc</div>
          <p className="mt-2 text-sm text-neutral-700/80 leading-6">
            Xác định chân tóc, mật độ, độ khô – để chọn routine “không sai nền”.
          </p>
        </aside>

        <div className="rounded-2xl bg-white/70 ring-1 ring-black/5 p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl bg-neutral-200/60 aspect-[4/5] ring-1 ring-black/5" />
            ))}
          </div>
          <p className="mt-6 text-sm text-neutral-600 leading-7">
            (Bạn thay các khối này bằng nội dung Figma: biểu đồ/ảnh minh hoạ…)
          </p>
        </div>
      </div>

      {/* Chương 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <aside className="rounded-2xl bg-[#dfe9d8] ring-1 ring-black/5 p-6">
          <div className="text-xs tracking-widest text-neutral-700/70">CHƯƠNG 2</div>
          <div className="mt-2 text-lg font-semibold text-neutral-900">Chia sẻ vấn đề</div>
          <p className="mt-2 text-sm text-neutral-700/80 leading-6">
            Chọn các vấn đề bạn đang gặp để Lumina lọc gợi ý đúng hơn.
          </p>
        </aside>

        <div className="rounded-2xl bg-white/70 ring-1 ring-black/5 p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-full bg-neutral-200/60 h-14 ring-1 ring-black/5" />
            ))}
          </div>
          <p className="mt-6 text-sm text-neutral-600 leading-7">
            (Chỗ này bạn thay thành chip/tag chọn vấn đề như Figma.)
          </p>
        </div>
      </div>
    </section>
  );
}

/** ===== SCREEN 2 (bên phải ảnh) ===== */
function HairScreenTwo({ onPrev }: { onPrev: () => void }) {
  const questions = useMemo(
    () => [
      { title: "Vấn đề da đầu của bạn là gì?", options: ["Gàu", "Dầu", "Khô", "Nhạy cảm"] },
      { title: "Mục quan tâm hàng đầu về tóc?", options: ["Rụng tóc", "Khô xơ", "Hư tổn", "Mỏng yếu"] },
      { title: "Mục tiêu tóc của bạn?", options: ["Mềm mượt", "Dày hơn", "Bóng khoẻ", "Giảm gãy rụng"] },
    ],
    []
  );

  return (
    <section className="space-y-10">
      <div className="rounded-2xl bg-white/70 ring-1 ring-black/5 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-0">
          {/* Left: form */}
          <div className="p-8 md:p-10 space-y-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900">
                Hỗ trợ tóc phát triển khoẻ mạnh
              </h2>
              <p className="mt-3 text-neutral-600 leading-7 max-w-2xl">
                Chọn nhanh vài thông tin để Lumina cá nhân hoá gợi ý cho bạn.
              </p>

              <button
                onClick={onPrev}
                className="mt-5 rounded-full bg-white ring-1 ring-black/10 px-5 py-2 text-sm text-neutral-800 hover:bg-neutral-50 transition"
              >
                ← Quay về màn 1
              </button>
            </div>

            {questions.map((q) => (
              <div key={q.title} className="space-y-3">
                <div className="text-sm font-semibold text-neutral-900">{q.title}</div>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      className="rounded-full bg-[#6f8f63] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-neutral-50 ring-1 ring-black/5 p-6">
              <div className="text-sm font-semibold text-neutral-900">Kết quả đề xuất</div>
              <p className="mt-2 text-sm text-neutral-600 leading-7">
                (Sau này bạn có thể tính logic lọc sản phẩm bằng dữ liệu tĩnh, vẫn không cần BE.)
              </p>
            </div>
          </div>

          {/* Right: ảnh minh hoạ xếp dọc giống screenshot */}
          <div className="bg-neutral-100/60 p-6 md:p-8 space-y-6">
            <RightImage src="/story-hair-side-1.png" alt="Side 1" />
            <RightImage src="/story-hair-side-2.png" alt="Side 2" />
            <RightImage src="/story-hair-side-3.png" alt="Side 3" />
          </div>
        </div>
      </div>

      {/* Grid sản phẩm gợi ý (placeholder giống Figma cuối trang) */}
      <section className="rounded-2xl bg-white/70 ring-1 ring-black/5 p-8 md:p-10">
        <div className="flex items-center justify-between">
          <h3 className="text-xl md:text-2xl font-semibold text-neutral-900">Sản phẩm đề xuất cho bạn</h3>
          <button className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition">
            View All →
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl bg-neutral-200/60 aspect-[4/5] ring-1 ring-black/5" />
          ))}
        </div>
      </section>
    </section>
  );
}

function RightImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-black/5 bg-white">
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}
