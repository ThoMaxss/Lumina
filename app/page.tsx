import Image from "next/image";
import { Catalog } from "@/components/home/Catalog";
import { Promostrip } from "@/components/home/Promostrip";
import { Categories } from "@/components/home/Categories";
import { Featured } from "@/components/home/Featured";
import { Brands } from "@/components/home/Brands";
import { Newsletter } from "@/components/home/Newsletter";
import { Footer } from "@/components/home/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#f3f3f3]">
      {/* HERO (FULL WIDTH) */}
      <section className="relative w-full">
        <div className="relative h-[520px] md:h-[786px] w-full overflow-hidden">
          <Image
            src="/BG.png"
            alt="Lumina hero"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* fade nối hero với nền */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 md:h-32 bg-gradient-to-b from-transparent to-[#f3f3f3]" />
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16 space-y-14 md:space-y-16">
        <Catalog />

        <div className="h-px w-full bg-black/5" />

        <Promostrip />

        <div className="h-px w-full bg-black/5" />

        <Categories />

        <Featured />

        <Brands />

        <Newsletter />

        <Footer />
      </section>
    </main>
  );
}
