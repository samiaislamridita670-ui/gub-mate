"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell, CheckCheck, Clock, ArrowLeft, RefreshCw,
  Heart, MessageCircle, Briefcase, CalendarDays, Info,
} from "lucide-react";

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
};

export default function NotificationsPage() {
  const router = useRouter();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/notifications${filter === "unread" ? "?unread=true" : ""}`,
        { cache: "no-store" }
      );

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "নোটিফিকেশন লোড করা যায়নি।");
      }

      setItems(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, [filter, router]);

  useEffect(() => {
    loadNotifications();

    const interval = window.setInterval(() => {
      loadNotifications();
    }, 30000);

    return () => window.clearInterval(interval);
  }, [loadNotifications]);

  const markAsRead = async (id: string) => {
    setBusy(true);
    try {
      const response = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "আপডেট করা যায়নি।");
      }

      await loadNotifications();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setBusy(false);
    }
  };

  const markAllAsRead = async () => {
    if (!unreadCount) return;

    setBusy(true);
    try {
      const response = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAll: true }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "আপডেট করা যায়নি।");
      }

      await loadNotifications();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setBusy(false);
    }
  };

  const getIcon = (title: string) => {
    const value = title.toLowerCase();
    if (value.includes("রক্ত") || value.includes("blood")) return Heart;
    if (value.includes("বার্তা") || value.includes("message")) return MessageCircle;
    if (value.includes("চাকরি") || value.includes("job")) return Briefcase;
    if (value.includes("অনুষ্ঠান") || value.includes("event")) return CalendarDays;
    return Info;
  };

  const formatDate = (value: string) =>
    new Intl.DateTimeFormat("bn-BD", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700"
        >
          <ArrowLeft size={17} /> ড্যাশবোর্ডে ফিরে যান
        </Link>

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Bell size={25} />
                </div>
                <h1 className="text-2xl font-bold sm:text-3xl">নোটিফিকেশন</h1>
                <p className="mt-2 text-sm text-blue-100">
                  ক্যাম্পাসের গুরুত্বপূর্ণ আপডেট এক জায়গায়।
                </p>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3">
                <p className="text-sm text-blue-100">অপঠিত নোটিফিকেশন</p>
                <p className="mt-1 text-3xl font-bold">{unreadCount}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-5">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                  filter === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                সব
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                  filter === "unread"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                অপঠিত ({unreadCount})
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={loadNotifications}
                disabled={loading || busy}
                aria-label="রিফ্রেশ"
                className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                <RefreshCw size={17} />
              </button>
              <button
                onClick={markAllAsRead}
                disabled={!unreadCount || busy}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <CheckCheck size={17} /> সব Read
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-5">
            {error && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="h-24 animate-pulse rounded-2xl bg-slate-100" />
                ))}
              </div>
            ) : items.length === 0 ? (
              <div className="py-16 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Bell size={30} />
                </div>
                <h2 className="text-lg font-bold text-slate-800">
                  {filter === "unread" ? "কোনো অপঠিত নোটিফিকেশন নেই" : "এখনো কোনো নোটিফিকেশন নেই"}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  নতুন আপডেট এলে এখানে দেখতে পাবে।
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => {
                  const Icon = getIcon(item.title);

                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl border p-4 transition hover:shadow-sm sm:p-5 ${
                        item.isRead
                          ? "border-slate-200 bg-white"
                          : "border-blue-200 bg-blue-50/60"
                      }`}
                    >
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                          <Icon size={21} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="font-bold text-slate-800">{item.title}</h3>
                            {!item.isRead && (
                              <span className="rounded-full bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white">
                                নতুন
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-sm leading-6 text-slate-600">
                            {item.message}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock size={13} /> {formatDate(item.createdAt)}
                            </span>

                            {item.link && (
                              <Link
                                href={item.link}
                                onClick={() => {
                                  if (!item.isRead) markAsRead(item.id);
                                }}
                                className="font-semibold text-blue-700 hover:underline"
                              >
                                বিস্তারিত দেখুন
                              </Link>
                            )}

                            {!item.isRead && (
                              <button
                                onClick={() => markAsRead(item.id)}
                                disabled={busy}
                                className="font-semibold text-slate-600 hover:text-blue-700 disabled:opacity-50"
                              >
                                Read হিসেবে চিহ্নিত করুন
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

