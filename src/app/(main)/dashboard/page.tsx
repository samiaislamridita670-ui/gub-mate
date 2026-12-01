import NotificationNavLink from "@/components/notifications/NotificationNavLink";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Heart,
  Home,
  LayoutDashboard,
  MessageCircle,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  Users,
} from "lucide-react";

import { auth } from "@/lib/auth";
import LogoutButton from "@/components/auth/LogoutButton";

const services = [
  {
    title: "রক্তদান",
    description: "রক্তদাতা খুঁজুন এবং জরুরি রক্তের অনুরোধ জানান।",
    href: "/blood-donation",
    icon: Heart,
    color: "bg-rose-50 text-rose-600",
  },
  {
    title: "বাসা ভাড়া",
    description: "শিক্ষার্থীদের জন্য বাসা ও মেস খুঁজুন।",
    href: "/housing",
    icon: Home,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "কেনাবেচা",
    description: "বই, গ্যাজেট ও প্রয়োজনীয় জিনিস কেনাবেচা করুন।",
    href: "/marketplace",
    icon: ShoppingBag,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "চাকরি ও ইন্টার্নশিপ",
    description: "ক্যারিয়ার ও ইন্টার্নশিপের সুযোগ খুঁজুন।",
    href: "/jobs",
    icon: BriefcaseBusiness,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "টিউশন",
    description: "টিউশন খুঁজুন অথবা টিউশনের সুযোগ দিন।",
    href: "/tuition",
    icon: GraduationCap,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "স্টাডি রিসোর্স",
    description: "পড়াশোনার প্রয়োজনীয় রিসোর্স খুঁজুন।",
    href: "/resources",
    icon: BookOpen,
    color: "bg-cyan-50 text-cyan-600",
  },
];

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const userName = session.user.name || "শিক্ষার্থী";
  const firstName = userName.trim().split(/\s+/)[0];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <GraduationCap size={23} />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-slate-900">
                GUB MATE
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                ক্যাম্পাস কমিউনিটি
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 sm:block"
            >
              হোমপেজ
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-7 px-4 py-8 sm:px-6 lg:grid-cols-[250px_1fr] lg:px-8">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-4">
            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              প্রধান মেনু
            </p>

            <nav className="space-y-1">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 rounded-xl bg-blue-50 px-3 py-3 text-sm font-bold text-blue-700"
              >
                <LayoutDashboard size={19} />
                ড্যাশবোর্ড
              </Link>

              <Link
                href="/"
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <Search size={19} />
                ক্যাম্পাস ঘুরে দেখুন
              </Link>

              <Link
                href="/"
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <Bell size={19} />
                নোটিশ ও আপডেট
              </Link>

              <Link
                href="/"
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <MessageCircle size={19} />
                কমিউনিটি
              </Link>
            </nav>

            <div className="my-5 border-t border-slate-100" />

            <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              অ্যাকাউন্ট
            </p>

            <div className="space-y-1">
              <Link
                href="/profile"
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
              >
                <UserRound size={19} />
                শিক্ষার্থী প্রোফাইল
              </Link>
              <Link
                href="/students"
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
              >
                <Users size={19} />
                শিক্ষার্থী ডিরেক্টরি
              </Link>
              <NotificationNavLink />
              <div className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500">
                <Settings size={19} />
                সেটিংস
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-blue-50 p-4">
              <ShieldCheck className="mb-2 text-blue-600" size={23} />
              <p className="text-sm font-bold text-slate-800">
                GUB MATE কমিউনিটি
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                আমাদের বিশ্ববিদ্যালয়, আমাদের এক কমিউনিটি।
              </p>
            </div>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-xl shadow-blue-900/10 sm:p-9">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-indigo-300/20 blur-2xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                <ShieldCheck size={14} />
                শিক্ষার্থী কমিউনিটি
              </span>

              <h1 className="mt-5 text-2xl font-extrabold sm:text-4xl">
                স্বাগতম, {firstName}! 👋
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                GUB MATE-এ তোমাকে স্বাগতম। তোমার ক্যাম্পাসের সুযোগ, সেবা ও
                কমিউনিটির সঙ্গে যুক্ত হও এক জায়গা থেকেই।
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                >
                  ক্যাম্পাস ঘুরে দেখুন
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-5">
              <h2 className="text-xl font-extrabold text-slate-900">
                শিক্ষার্থী সেবাসমূহ
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                তোমার প্রয়োজনীয় ক্যাম্পাস সেবাগুলো এক জায়গায়।
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${service.color}`}
                      >
                        <Icon size={23} />
                      </div>
                      <ArrowUpRight
                        size={19}
                        className="text-slate-300 transition group-hover:text-blue-600"
                      />
                    </div>

                    <h3 className="mt-5 font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
                      {service.description}
                    </p>
                    <span className="mt-4 inline-block text-xs font-semibold text-blue-600">
                      শীঘ্রই আসছে
                    </span>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <UserRound size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  অ্যাকাউন্টের তথ্য
                </h2>
                <p className="text-xs text-slate-500">
                  তোমার লগইন করা অ্যাকাউন্ট
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-slate-400">নাম</p>
                <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                  {session.user.name}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">ইমেইল</p>
                <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                  {session.user.email}
                </p>
              </div>
            </div>
          </div>

          <footer className="py-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} GUB MATE. আমাদের বিশ্ববিদ্যালয়,
            আমাদের এক কমিউনিটি।
          </footer>
        </section>
      </div>
    </main>
  );
}



