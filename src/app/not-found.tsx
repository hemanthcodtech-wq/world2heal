import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0B2235] px-4 text-center text-white">
      <img src="/logo/logo.png" alt="World2Heal" className="h-10 w-auto mb-8" />
      <h1 className="text-6xl font-extrabold text-[#FF7900]">404</h1>
      <p className="mt-4 text-lg text-slate-300">
        Página não encontrada / Page not found
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/pt/"
          className="rounded-full bg-[#FF7900] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E56B00]"
        >
          Início (PT)
        </Link>
        <Link
          href="/en/"
          className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
        >
          Home (EN)
        </Link>
      </div>
    </main>
  );
}
