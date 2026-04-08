const navItems = ["Menu", "How It Works", "Offers", "Contact"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-orange-100/70 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white">
            F
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">FoodieGo</span>
        </a>

        <ul className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          {navItems.map((item) => (
            <li key={item}>
              <a href="#" className="transition-colors hover:text-orange-600">
                {item}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#"
          className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
        >
          Order Now
        </a>
      </nav>
    </header>
  );
}
