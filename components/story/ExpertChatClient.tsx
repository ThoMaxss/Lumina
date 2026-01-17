// components/story/ExpertChatClient.tsx
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Expert } from "@/data/experts";

type Msg = { id: string; role: "user" | "expert"; text: string };

export function ExpertChatClient({ expert }: { expert: Expert }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>(() => [
    {
      id: "m0",
      role: "expert",
      text: `Chào bạn, mình là ${expert.name}. Bạn mô tả giúp mình tình trạng tóc/da đầu hiện tại (bết, khô xơ, gãy rụng, gàu, ngứa...) và tần suất gội nhé.`,
    },
  ]);

  const title = useMemo(() => `Chat với ${expert.name}`, [expert.name]);

  const send = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);

    // demo reply (prototype)
    const reply: Msg = {
      id: crypto.randomUUID(),
      role: "expert",
      text:
        "Mình đã ghi nhận. Bạn cho mình thêm 1 thông tin: tóc bạn thuộc da đầu dầu hay khô, và gần đây có uốn/nhuộm không? Mình sẽ gợi ý routine phù hợp.",
    };
    setTimeout(() => setMessages((prev) => [...prev, reply]), 450);

    setInput("");
  };

  return (
    <main className="bg-[#f3f3f3] min-h-[calc(100vh-88px)]">
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-2xl bg-white/60 backdrop-blur ring-1 ring-black/5 overflow-hidden">
          {/* TOP BAR */}
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-black/5">
            <div>
              <div className="text-sm text-neutral-700/70">Liên hệ chuyên gia</div>
              <div className="text-lg font-extrabold text-neutral-900">{title}</div>
            </div>

            <Link
              href="/cau-chuyen/giai-ma-toc/chuyen-gia"
              className="text-sm font-semibold text-neutral-900/70 hover:text-neutral-900 transition"
            >
              ← Đổi chuyên gia
            </Link>
          </div>

          {/* CHAT AREA */}
          <div className="px-6 py-6">
            <div className="space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={[
                    "flex",
                    m.role === "user" ? "justify-end" : "justify-start",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ring-1",
                      m.role === "user"
                        ? "bg-neutral-900 text-white ring-black/10"
                        : "bg-white/70 text-neutral-800 ring-black/5",
                    ].join(" ")}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* INPUT */}
            <div className="mt-6 flex items-end gap-3">
              <div className="flex-1 rounded-2xl bg-white/70 ring-1 ring-black/5 p-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Nhập nội dung…"
                  className="w-full min-h-[46px] max-h-[160px] bg-transparent outline-none text-sm text-neutral-800 placeholder:text-neutral-400 resize-none"
                />
              </div>

              <button
                type="button"
                onClick={send}
                className="shrink-0 inline-flex items-center justify-center rounded-full bg-[#86A77A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#7b9d70] transition"
              >
                Gửi
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
