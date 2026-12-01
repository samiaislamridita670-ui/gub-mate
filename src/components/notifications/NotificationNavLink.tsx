"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";

export default function NotificationNavLink() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let active = true;

    const loadCount = async () => {
      try {
        const response = await fetch("/api/notifications", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const data = await response.json();
        if (active) setCount(data.unreadCount || 0);
      } catch {
        // Keep the existing count if the request fails.
      }
    };

    loadCount();
    const timer = window.setInterval(loadCount, 60000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  return (
    <Link
      href="/notifications"
      className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
    >
      <span className="flex items-center gap-3">
        <Bell size={19} />
        নোটিফিকেশন
      </span>

      {count > 0 && (
        <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
