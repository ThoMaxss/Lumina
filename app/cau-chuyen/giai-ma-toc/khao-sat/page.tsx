import Image from "next/image";
import Link from "next/link";

const QUESTIONS = [
  {
    q: "Vấn đề da đầu của bạn là gì?",
    options: ["Gàu", "Bết dầu", "Ngứa", "Da đầu nhạy cảm"],
  },
  {
    q: "Mối quan tâm hàng đầu về tóc mà bạn muốn giải quyết là gì?",
    options: ["Rụng tóc", "Khô xơ", "Chẻ ngọn", "Xẹp tóc", "Hư tổn"],
  },
  {
    q: "Mục tiêu của bạn khi sử dụng sản phẩm tạo kiểu hoặc dưỡng tóc là gì?",
    options: ["Vào nếp tự nhiên", "Bồng bềnh", "Mượt & bóng", "Giảm xơ rối"],
  },
];

export default function KhaoSatGiaiMaTocPage() {
  return (
    <main className="bg-[#f3f3f3]">
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          {/* LEFT content */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-white/60 ring-1 ring-black/5 shadow-sm p-6 md:p-8">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Hỗ trợ tóc phát triển khoẻ mạnh
              </h1>
              <p className="mt-3 text-sm md:text-base text-neutral-700/75 leading-7">
                Trả lời vài câu hỏi nhanh để Lumina chọn đúng nhóm sản phẩm phù hợp với bạn.
              </p>
            </div>

            {QUESTIONS.map((item) => (
              <div key={item.q} className="rounded-3xl bg-white/55 ring-1 ring-black/5 p-6 md:p-8">
                <div className="text-sm font-semibold text-neutral-900">{item.q}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt) => (
                    <button
                      key={opt}
                      className="rounded-full bg-[#8EA07A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7F936C] transition"
                      type="button"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="rounded-3xl bg-white/55 ring-1 ring-black/5 p-6 md:p-8 text-center">
              <div className="text-lg font-extrabold">Kết quả đã có!</div>
              <p className="mt-2 text-sm text-neutral-700/70">
                Lumina sẽ tổng hợp và gợi ý routine/sản phẩm phù hợp.
              </p>

              <div className="mt-6 flex items-center justify-center gap-3">
                <Link
                  href="/cau-chuyen/giai-ma-toc"
                  className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 hover:bg-neutral-50 transition"
                >
                  ← Quay lại
                </Link>
                <Link
                  href="#goi-y"
                  className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 transition"
                >
                  Xem gợi ý
                </Link>
              </div>
            </div>

            {/* Gợi ý sản phẩm (mock grid) */}
            <div id="goi-y" className="rounded-3xl bg-white/55 ring-1 ring-black/5 p-6 md:p-8">
              <div className="flex items-center justify-between">
                <h2 className="text-lg md:text-xl font-extrabold">Sản phẩm đề xuất cho bạn</h2>
                <button className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800 transition">
                  View All →
                </button>
              </div>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="rounded-2xl bg-neutral-200/60 ring-1 ring-black/5 overflow-hidden">
                    <div className="aspect-[4/3] bg-neutral-300/60" />
                    <div className="p-3">
                      <div className="h-3 w-3/4 bg-neutral-300/70 rounded" />
                      <div className="mt-2 h-3 w-1/2 bg-neutral-300/50 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT images column giống mock bạn gửi */}
          <aside className="space-y-6">
            <div className="rounded-3xl overflow-hidden ring-1 ring-black/5 bg-white/40">
              <div className="relative aspect-[4/3]">
                <Image src="/promo-3.png" alt="Hair 1" fill className="object-cover" priority />
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden ring-1 ring-black/5 bg-white/40">
              <div className="relative aspect-[4/3]">
                <Image src="/promo-4.png" alt="Hair 2" fill className="object-cover" />
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden ring-1 ring-black/5 bg-white/40">
              <div className="relative aspect-[4/3]">
                <Image src="/promo-2.png" alt="Hair 3" fill className="object-cover" />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
