export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-14 top-20 h-64 w-64 rounded-full bg-orange-300/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-8 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl" />

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-700">
            Fast delivery in 25 minutes
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Fresh meals at your door,
            <span className="block text-orange-600">hot and right on time.</span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Discover top-rated local restaurants, curated chef specials, and seamless doorstep delivery for every craving.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="rounded-full bg-orange-500 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:bg-orange-600"
            >
              Explore Menu
            </a>
            <a
              href="#"
              className="rounded-full border border-slate-300 px-6 py-3 text-center text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-white"
            >
              Download App
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xl shadow-orange-100/50 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 p-4">
                <p className="text-sm font-medium text-slate-600">Most Loved</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">Truffle Burger</h3>
                <p className="mt-3 text-sm text-orange-600">Delivery in 18 min</p>
              </article>
              <article className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 p-4">
                <p className="text-sm font-medium text-slate-600">Chef Pick</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">Saffron Pasta</h3>
                <p className="mt-3 text-sm text-orange-600">Delivery in 22 min</p>
              </article>
              <article className="rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 p-4 sm:col-span-2">
                <p className="text-sm font-medium text-slate-600">Weekend Offer</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">Flat 30% off on first 3 orders</h3>
                <p className="mt-3 text-sm text-orange-600">Use code: TASTY30</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
