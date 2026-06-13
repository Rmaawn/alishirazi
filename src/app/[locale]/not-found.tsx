import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center px-6 text-center">
      <span className="font-display text-[clamp(5rem,18vw,12rem)] leading-none text-warm-dark">
        404
      </span>
      <p className="mt-4 max-w-sm text-pretty text-warm">
        این صفحه در آرشیو یافت نشد. · This page was not found in the archive.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-warm/40 px-7 py-3 text-sm uppercase tracking-wider text-stone transition-colors hover:border-gold hover:text-gold"
      >
        ← Home / خانه
      </Link>
    </div>
  );
}
