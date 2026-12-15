import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center text-slate-200">
      <h1 className="font-display text-3xl font-semibold text-white">Page not found</h1>
      <p className="max-w-md text-sm text-slate-400">
        The page you requested does not exist.
      </p>
      <Link href="/" className="btn-imr">
        Back to portfolio
      </Link>
    </main>
  );
}
