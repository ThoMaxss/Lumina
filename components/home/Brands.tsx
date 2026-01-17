import Image from "next/image";
import { brands } from "@/data/brands";

export function Brands() {
  return (
    <section className="w-full rounded-2xl bg-[#e9e9e9] px-6 py-14 md:px-12">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900">
          Nhãn hàng đối tác
        </h2>
        <p className="mt-3 text-sm md:text-base text-neutral-700/70">
          Được tin dùng bởi hơn 50 đối tác trên khắp thế giới
        </p>
      </div>

      {/* Grid: mỗi logo nằm trong 1 ô cao cố định để đồng đều */}
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-10 gap-y-10 place-items-center">
        {brands.map((b) => (
          <div
            key={b.name}
            className="group h-14 md:h-16 w-full flex items-center justify-center"
            title={b.name}
          >
            <Image
              src={b.logo}
              alt={b.name}
              width={220}
              height={80}
              className="h-full w-auto object-contain opacity-80 transition duration-300 group-hover:opacity-100"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
