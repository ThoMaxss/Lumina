export function Newsletter() {
  return (
    <section className="w-full rounded-2xl bg-[#9FB09B] px-8 py-10 text-white">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h3 className="text-2xl font-extrabold leading-tight">
            STAY UP TO DATE ABOUT <br /> OUR LATEST OFFERS
          </h3>
        </div>

        <form className="flex flex-col gap-3 md:items-end">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full md:max-w-md rounded-full bg-white/90 px-5 py-3 text-sm text-neutral-900 placeholder:text-neutral-500 outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-white"
          />
          <button
            type="button"
            className="w-full md:max-w-md rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-900 hover:bg-white/90 transition"
          >
            Subscribe to newsletter
          </button>
        </form>
      </div>
    </section>
  );
}
