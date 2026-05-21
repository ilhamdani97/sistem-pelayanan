"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useMemo } from "react";
import { signOut, useSession } from "next-auth/react";
import { clearSession } from "@/lib/local-auth";
import { useLocalSession } from "@/lib/local-session";

const navigation = [
  { label: "Ringkasan", href: "/dashboard" },
  { label: "Ajukan Pelayanan", href: "/dashboard/layanan" },
  { label: "Pengajuan", href: "/dashboard/pengajuan" },
  { label: "Aktivitas", href: "/dashboard/aktivitas" },
];

export function AppShell({ children }: Readonly<{ children: ReactNode }>) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: googleSession, status } = useSession();
  const localSession = useLocalSession();
  const user = useMemo(() => {
    if (googleSession?.user) {
      return {
        name: googleSession.user.name ?? "Pengguna",
        email: googleSession.user.email ?? "akun@systemdigital.local",
        role: "Pengguna SSO",
        avatar: getInitials(googleSession.user.name ?? googleSession.user.email),
      };
    }

    return localSession;
  }, [localSession, googleSession]);

  useEffect(() => {
    if (status !== "loading" && !user) {
      router.replace("/");
    }
  }, [router, status, user]);

  function handleLogout() {
    clearSession();

    if (googleSession) {
      signOut({ callbackUrl: "/" });
      return;
    }

    router.replace("/");
  }

  if (status === "loading" || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f4ee] text-sm font-medium text-slate-500">
        Menyiapkan ruang kerja...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f4ee] text-slate-950">
      <div className="mx-auto grid min-h-screen max-w-7xl gap-5 px-5 py-5 lg:grid-cols-[280px_1fr] lg:px-6">
        <aside className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_20px_70px_rgba(15,23,42,0.07)] lg:sticky lg:top-5 lg:h-[calc(100vh-2.5rem)]">
          <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300">
              System Digital
            </p>
            <h1 className="mt-4 text-xl font-black leading-tight">
              Manajemen Pelayanan Digital
            </h1>
            <p className="mt-3 text-xs leading-5 text-slate-300">
              Aman, sederhana, dan siap berkembang untuk layanan publik lintas unit.
            </p>
          </div>

          <nav className="mt-5 grid gap-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-2xl px-4 py-3 text-sm font-bold transition ${
                    isActive
                      ? "bg-amber-300 text-slate-950 shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sm font-black text-slate-950 shadow-sm">
                {user.avatar}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-950">{user.name}</p>
                <p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
            >
              Keluar
            </button>
          </div>
        </aside>

        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}

function getInitials(value?: string | null) {
  if (!value) {
    return "PG";
  }

  return value
    .split(" ")
    .map((item) => item[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
