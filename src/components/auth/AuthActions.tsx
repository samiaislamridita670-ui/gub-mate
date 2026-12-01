"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, LayoutDashboard, UserPlus, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function AuthActions() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();
    router.replace("/");
    router.refresh();
  };

  if (isPending) {
    return (
      <div className="hidden h-10 w-36 animate-pulse rounded-xl bg-slate-100 sm:block" />
    );
  }

  if (session?.user) {
    return (
      <div className="hidden items-center gap-3 sm:flex">
        <span className="max-w-36 truncate text-sm font-semibold text-slate-700">
          {session.user.name}
        </span>

        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-xl border border-blue-100 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
        >
          <LayoutDashboard size={17} />
          ড্যাশবোর্ড
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut size={17} />
          লগআউট
        </button>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-3 sm:flex">
      <Link
        href="/login"
        className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
      >
        <LogIn size={17} />
        লগইন
      </Link>

      <Link
        href="/register"
        className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
      >
        কমিউনিটিতে যোগ দিন
        <UserPlus size={17} />
      </Link>
    </div>
  );
}
