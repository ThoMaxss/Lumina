import Image from "next/image";
import Link from "next/link";
import { storyTopics } from "@/data/story-topics";

export function StoryTopicGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {storyTopics.map((t) => (
          <Link
            key={t.id}
            href={t.href}
            className="group block overflow-hidden rounded-2xl bg-white/35 ring-1 ring-black/5 shadow-sm hover:shadow-md transition"
          >
            {/* IMAGE */}
            <div className="relative h-[220px] md:h-[240px] bg-neutral-200">
              <Image
                src={t.image.startsWith("/") ? t.image : `/${t.image}`}
                alt={t.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                priority={t.id === "giai-ma-mai-toc"}
              />

              {/* overlay luxury (KHÔNG chặn click) */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>

            {/* TEXT STRIP */}
            <div className="rounded-t-2xl -mt-6 mx-5 mb-5 bg-[#f3f3f3]/90 backdrop-blur ring-1 ring-black/5 px-5 py-4">
              <div className="text-[15px] font-semibold text-neutral-900">
                {t.title}
              </div>
              <div className="mt-1 text-sm text-neutral-700/65">{t.desc}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
