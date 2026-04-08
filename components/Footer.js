export default function Footer() {
  return (
    <footer className="mt-auto border-t border-orange-100 bg-white/90">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} FoodieGo. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="transition-colors hover:text-orange-600">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-orange-600">
            Terms
          </a>
          <a href="#" className="transition-colors hover:text-orange-600">
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
