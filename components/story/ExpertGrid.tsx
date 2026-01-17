// components/story/ExpertGrid.tsx
import Image from "next/image";
import Link from "next/link";
import type { Expert } from "@/data/experts";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const last = parts[parts.length - 1] ?? "A";
  return last.slice(0, 1).toUpperCase();
}

export function ExpertGrid({
  experts,
  baseHref,
}: {
  experts: Expert[];
  baseHref: string;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-10">
      {experts.map((e) => {
        const hasAvatar = Boolean(e.avatar && e.avatar.trim().length > 0);

        return (
          <Link
            key={e.id}
            href={`${baseHref}/${e.slug}`}
            className="group text-center"
            aria-label={`Chat với ${e.name}`}
            title={e.name}
          >
            <div className="mx-auto h-24 w-24 md:h-28 md:w-28 rounded-full bg-white/60 ring-1 ring-black/10 shadow-sm grid place-items-center overflow-hidden transition group-hover:shadow-md">
              {hasAvatar ? (
                <div className="relative h-full w-full">
                  <Image
                    src={e.avatar as string}
                    alt={e.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="h-full w-full grid place-items-center bg-gradient-to-b from-black/5 to-black/0">
                  <span className="text-xl font-extrabold text-neutral-800/70">
                    {getInitials(e.name)}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 text-xs md:text-sm text-neutral-900/80">
              {e.name}
            </div>

            <div className="mt-1 text-[11px] text-neutral-600/60 opacity-0 group-hover:opacity-100 transition">
              Nhấn để chat →
            </div>
          </Link>
        );
      })}
    </div>
  );
}
