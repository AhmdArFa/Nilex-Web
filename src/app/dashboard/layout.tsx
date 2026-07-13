"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { LayoutGrid, Users, ScanEye, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutGrid },
  { href: "/dashboard/farmers", label: "Farmers", icon: Users },
  { href: "/dashboard/predictions", label: "Predictions", icon: ScanEye },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-papyrus">
        <p className="font-data text-sm text-ink-soft">Loading manifest…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-papyrus-soft">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-sand-line bg-papyrus px-4 py-6 md:flex">
        <Link href="/" className="px-2 font-display text-lg font-semibold text-ink">
          NILEX<span className="text-citrus">.AI</span>
        </Link>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  active
                    ? "bg-nile-teal text-papyrus font-medium"
                    : "text-ink-soft hover:bg-sand-line-soft"
                }`}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-sand-line pt-4">
          <p className="px-2 text-sm font-medium text-ink">{user.name}</p>
          <p className="px-2 font-data text-[11px] text-ink-soft">{user.role}</p>
          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-ink-soft transition hover:bg-sand-line-soft"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-x-hidden px-6 py-6 md:px-10 md:py-8">{children}</main>
    </div>
  );
}
