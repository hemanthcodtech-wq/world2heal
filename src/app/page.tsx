"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/pt/");
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0B2235] text-white p-6 text-center">
      <img src="/logo/logo.png" alt="World2Heal" className="h-12 w-auto mb-6" />
      <p className="text-sm text-slate-300 mb-4">Redirecting to Portuguese (Angola)...</p>
      <div className="flex gap-4">
        <a href="/pt/" className="rounded-full bg-[#FF7900] px-5 py-2 text-sm font-semibold text-white">
          Português
        </a>
        <a href="/en/" className="rounded-full border border-white/25 px-5 py-2 text-sm font-semibold text-white">
          English
        </a>
      </div>
    </main>
  );
}
