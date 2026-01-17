import Image from "next/image";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-130 md:h-196">
        <Image
          src="/BG.png"
          alt="Lumina hero"
          fill
          priority
          className="object-cover"
        />
      </div>
    </section>
  );
}
