import Image from "next/image";

type Product = {
  id?: string;
  name: string;
  price: string;
  image: string;
  tag?: string;
};

export function ProductCard({ p }: { p: Product }) {
  return (
    <div className="rounded-xl bg-white shadow-sm ring-1 ring-black/5 overflow-hidden">
      <div className="relative h-40">
        <Image src={p.image} alt={p.name} fill className="object-cover" />
        {p.tag && (
          <span className="absolute left-2 top-2 rounded-full bg-black/80 px-2 py-1 text-xs text-white">
            {p.tag}
          </span>
        )}
      </div>

      <div className="p-3">
        <div className="text-sm font-medium">{p.name}</div>
        <div className="mt-1 text-sm text-neutral-600">{p.price}</div>
      </div>
    </div>
  );
}
