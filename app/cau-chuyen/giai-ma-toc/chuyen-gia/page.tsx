// app/cau-chuyen/giai-ma-toc/chuyen-gia/page.tsx
import Link from "next/link";
import { experts } from "@/data/experts";
import { ExpertGrid } from "@/components/story/ExpertGrid";

export default function ExpertsPage() {
  return (
    <main className="bg-[#f3f3f3]">
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl bg-white/60 backdrop-blur ring-1 ring-black/5 p-6 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-neutral-900">
                Liên hệ chuyên gia
              </h1>
              <p className="mt-2 text-sm md:text-base text-neutral-700/70 max-w-2xl leading-6">
                Chọn một chuyên gia để Lumina kết nối và bắt đầu trao đổi. Bạn có thể mô tả tình trạng tóc/da đầu
                để được gợi ý phù hợp.
              </p>
            </div>

            <Link
              href="/cau-chuyen/giai-ma-toc"
              className="shrink-0 text-sm font-semibold text-neutral-900/70 hover:text-neutral-900 transition"
            >
              ← Quay lại
            </Link>
          </div>

          <div className="mt-8">
            <ExpertGrid experts={experts} baseHref="/cau-chuyen/giai-ma-toc/chuyen-gia" />
          </div>
        </div>
      </section>
    </main>
  );
}
