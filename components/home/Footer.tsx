import Link from "next/link";

const COLS = [
  { title: "COMPANY", items: ["About", "Features", "Works", "Career"] },
  { title: "HELP", items: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"] },
  { title: "FAQ", items: ["Account", "Manage Deliveries", "Orders", "Payments"] },
  { title: "RESOURCES", items: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"] },
];

export function Footer() {
  return (
    <footer className="w-full pb-12">
      <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
        <div>
          <div className="text-lg font-semibold">Lumina.</div>
          <p className="mt-3 text-sm text-neutral-600 max-w-xs">
            We have products that suit your style and which you’re proud to wear.
            From women to men.
          </p>

          <div className="mt-5 flex gap-3 text-neutral-600">
            <span className="h-9 w-9 rounded-full bg-white shadow-sm ring-1 ring-black/5 grid place-items-center">f</span>
            <span className="h-9 w-9 rounded-full bg-white shadow-sm ring-1 ring-black/5 grid place-items-center">in</span>
            <span className="h-9 w-9 rounded-full bg-white shadow-sm ring-1 ring-black/5 grid place-items-center">ig</span>
          </div>
        </div>

        {COLS.map((c) => (
          <div key={c.title}>
            <div className="text-sm font-semibold tracking-wide text-neutral-900">{c.title}</div>
            <ul className="mt-4 space-y-3 text-sm text-neutral-600">
              {c.items.map((it) => (
                <li key={it}>
                  <Link href="#" className="hover:text-neutral-900 transition">
                    {it}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 h-px w-full bg-black/5" />
      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-xs text-neutral-500">
        <span>© 2026 Lumina. All Rights Reserved</span>
        <div className="flex gap-3">
          <span className="rounded bg-white px-2 py-1 ring-1 ring-black/5">VISA</span>
          <span className="rounded bg-white px-2 py-1 ring-1 ring-black/5">MC</span>
          <span className="rounded bg-white px-2 py-1 ring-1 ring-black/5">PayPal</span>
          <span className="rounded bg-white px-2 py-1 ring-1 ring-black/5">ApplePay</span>
        </div>
      </div>
    </footer>
  );
}
