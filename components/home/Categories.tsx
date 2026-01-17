import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  { label: "Chăm sóc da", src: "/cat-1.png", href: "/san-pham?cat=skincare", variant: "tall-left" as const },
  { label: "Nước hoa", src: "/cat-2.png", href: "/san-pham?cat=perfume", variant: "mid-top" as const },
  { label: "Mỹ phẩm", src: "/cat-3.png", href: "/san-pham?cat=makeup", variant: "mid-bottom" as const },
  { label: "Chăm sóc cơ thể", src: "/cat-4.png", href: "/san-pham?cat=bodycare", variant: "tall-right" as const },
];

function Card({
  label,
  src,
  href,
  className,
}: {
  label: string;
  src: string;
  href: string;
  className: string;
}) {
  return (
    <Link
      href={href}
      className={[
        "group relative overflow-hidden rounded-2xl bg-white/30 ring-1 ring-black/5",
        "shadow-sm hover:shadow-md transition",
        className,
      ].join(" ")}
    >
      <Image
        src={src}
        alt={label}
        fill
        className="object-cover transition duration-500 group-hover:scale-[1.03]"
        sizes="(max-width: 768px) 100vw, 33vw"
        priority={false}
      />

      {/* overlay nhẹ để chữ rõ */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition" />

      {/* chip label */}
      <span className="absolute left-4 bottom-4 rounded-full bg-[#e6efe3]/90 px-4 py-1.5 text-sm font-semibold text-neutral-800 ring-1 ring-black/5">
        {label}
      </span>
    </Link>
  );
}

export function Categories() {
  return (
    <section className="w-full">
      <h2 className="text-center text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900">
        Danh mục sản phẩm
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
        {/* Left tall */}
        <Card
          label={CATEGORIES[0].label}
          src={CATEGORIES[0].src}
          href={CATEGORIES[0].href}
          className="md:row-span-2 h-[260px] md:h-[420px]"
        />

        {/* Middle column: 2 stacked */}
        <div className="grid grid-cols-1 gap-5 md:gap-6">
          <Card
            label={CATEGORIES[1].label}
            src={CATEGORIES[1].src}
            href={CATEGORIES[1].href}
            className="h-[200px]"
          />
          <Card
            label={CATEGORIES[2].label}
            src={CATEGORIES[2].src}
            href={CATEGORIES[2].href}
            className="h-[200px]"
          />
        </div>

        {/* Right tall */}
        <Card
          label={CATEGORIES[3].label}
          src={CATEGORIES[3].src}
          href={CATEGORIES[3].href}
          className="md:row-span-2 h-[260px] md:h-[420px]"
        />
      </div>
    </section>
  );
}
