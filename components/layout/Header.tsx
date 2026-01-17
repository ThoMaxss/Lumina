"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/gioi-thieu" },
  { label: "Sản phẩm", href: "/san-pham" },
  { label: "Câu chuyện của bạn", href: "/cau-chuyen" },
  { label: "Tin tức sự kiện", href: "/tin-tuc" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#e5e5e5]/85 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="h-22 flex items-center">
          {/* LOGO */}
          <Link href="/" className="flex items-center">
            <Image
              src="/Lumina.svg"
              alt="Lumina"
              width={140}
              height={38}
              priority
              className="h-9.5 w-auto opacity-90"
            />
          </Link>

          {/* NAV */}
          <nav className="mx-auto hidden md:flex items-center gap-10 text-[15px] text-neutral-800">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "group relative py-2 transition",
                    active ? "font-semibold" : "opacity-80 hover:opacity-100",
                  ].join(" ")}
                >
                  {item.label}

                  {/* underline */}
                  <span
                    className={[
                      "absolute left-0 right-0 -bottom-1 mx-auto h-0.5 w-0 rounded-full bg-neutral-900 transition-all duration-300",
                      active ? "w-full" : "group-hover:w-full",
                    ].join(" ")}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Spacer phải để giữ nav cân giữa */}
          <div className="w-35" />
        </div>
      </div>
    </header>
  );
}
