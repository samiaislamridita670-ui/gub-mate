"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  LayoutDashboard,
  LogIn,
  LogOut,
  UserPlus,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const menuItems = [
  { label: "হোম", href: "/" },
  { label: "ঘুরে দেখুন", href: "/#features" },
  { label: "সংবাদ ও অনুষ্ঠান", href: "/#news-events" },
  { label: "আমাদের ক্যাম্পাস", href: "/#campus" },
  { label: "যেভাবে কাজ করে", href: "/#how-it-works" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const closeMenu = () => setIsOpen(false);

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (!error) {
      closeMenu();
      router.replace("/");
      router.refresh();
    }
  };

  return (
    <div className="relative sm:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition hover:bg-slate-100"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="মেনু বন্ধ করুন"
            onClick={closeMenu}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div
            id="mobile-navigation"
            className="absolute right-0 top-14 z-50 w-[min(88vw,340px)] rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl"
          >
            <nav className="flex flex-col gap-1">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-3 border-t border-slate-100 pt-3">
              {isPending ? (
                <div className="h-20 animate-pulse rounded-xl bg-slate-100" />
              ) : session?.user ? (
                <>
                  <div className="mb-3 rounded-xl bg-blue-50 p-3">
                    <p className="text-xs text-slate-500">স্বাগতম</p>
                    <p className="mt-1 truncate text-sm font-bold text-slate-800">
                      {session.user.name}
                    </p>
                  </div>

                  <Link
                    href="/dashboard"
                    onClick={closeMenu}
                    className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                  >
                    <LayoutDashboard size={18} />
                    ড্যাশবোর্ড
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-2 flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                  >
                    <LogOut size={18} />
                    লগআউট
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    <LogIn size={18} />
                    লগইন
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenu}
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    কমিউনিটিতে যোগ দিন
                    <UserPlus size={17} />
                    <ArrowUpRight size={16} />
                  </Link>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
