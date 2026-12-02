import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background-50 px-4 text-center">
      <p className="font-label text-[11px] uppercase tracking-[0.28em] text-primary-700">404</p>
      <h1 className="mt-4 max-w-lg text-3xl leading-tight text-foreground-950 md:text-4xl">Bu sahifa topilmadi</h1>
      <p className="mt-3 break-all font-label text-xs text-foreground-400">{location.pathname}</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-foreground-950 px-6 py-3 text-sm font-semibold text-background-50 transition-colors hover:bg-primary-600"
      >
        <span className="grid size-4 place-items-center" aria-hidden>
          <i className="ri-arrow-left-line text-base" />
        </span>
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}