import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/layout/MobileMenu";
import AuthActions from "@/components/auth/AuthActions";

import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Home as HomeIcon,
  Search,
  ShoppingBag,
  BriefcaseBusiness,
  GraduationCap,
  BookOpen,
  HandHeart,
  MessageCircle,
  Users,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Sparkles,
  Globe,
  CalendarDays,
} from "lucide-react";

const features = [
  {
    title: "রক্তদান",
    description:
      "রক্তদাতা খুঁজুন, জরুরি প্রয়োজনে সাড়া দিন এবং মানুষের জীবন বাঁচাতে সহায়তা করুন।",
    icon: Heart,
    color: "bg-rose-50 text-rose-600",
  },
  {
    title: "বাসা ভাড়া",
    description:
      "ক্যাম্পাসের কাছাকাছি শিক্ষার্থীদের উপযোগী রুম, ফ্ল্যাট, মেস ও সিট খুঁজুন।",
    icon: HomeIcon,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "হারানো ও পাওয়া",
    description:
      "ক্যাম্পাসে কিছু হারিয়েছেন? অন্যদের সাহায্য করুন এবং নিজের জিনিস ফিরে পান।",
    icon: Search,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "কেনাবেচার বাজার",
    description:
      "শিক্ষার্থীদের সঙ্গে বই, গ্যাজেট ও প্রয়োজনীয় জিনিস কেনাবেচা বা বিনিময় করুন।",
    icon: ShoppingBag,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "চাকরি ও ইন্টার্নশিপ",
    description:
      "ইন্টার্নশিপ, খণ্ডকালীন চাকরি এবং ক্যারিয়ার গড়ার সুযোগ খুঁজে নিন।",
    icon: BriefcaseBusiness,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "টিউশন খুঁজুন",
    description:
      "বিশ্বস্ত গৃহশিক্ষক খুঁজছেন এমন শিক্ষার্থী ও পরিবারের সঙ্গে যোগাযোগ করুন।",
    icon: GraduationCap,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "দক্ষতা ও সেবা",
    description:
      "নিজের দক্ষতা তুলে ধরুন, সেবা প্রদান করুন এবং গ্রাহকদের সঙ্গে যুক্ত হোন।",
    icon: HandHeart,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "পড়াশোনার উপকরণ",
    description:
      "প্রয়োজনীয় একাডেমিক উপকরণ, নোট ও শিক্ষাসামগ্রী শেয়ার করুন।",
    icon: BookOpen,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "শিক্ষার্থী কমিউনিটি",
    description:
      "অন্যান্য শিক্ষার্থীদের সঙ্গে পরিচিত হোন এবং সুন্দর সম্পর্ক গড়ে তুলুন।",
    icon: Users,
    color: "bg-pink-50 text-pink-600",
  },
  {
    title: "বার্তা ও আপডেট",
    description:
      "বার্তালাপ ও গুরুত্বপূর্ণ বিজ্ঞপ্তির মাধ্যমে সবার সঙ্গে যুক্ত থাকুন।",
    icon: MessageCircle,
    color: "bg-teal-50 text-teal-600",
  },
];

const steps = [
  {
    number: "০১",
    title: "কমিউনিটিতে যোগ দিন",
    description:
      "অ্যাকাউন্ট তৈরি করুন এবং জিইউবি শিক্ষার্থী কমিউনিটির অংশ হয়ে উঠুন।",
    icon: Users,
  },
  {
    number: "০২",
    title: "সুযোগগুলো খুঁজে নিন",
    description:
      "ক্যাম্পাসের বিভিন্ন সেবা, উপকরণ ও সুযোগ খুঁজে নিন।",
    icon: Search,
  },
  {
    number: "০৩",
    title: "যুক্ত হোন ও এগিয়ে যান",
    description:
      "শিক্ষার্থীদের সঙ্গে যুক্ত হোন, সুযোগ ভাগ করে নিন এবং একে অপরকে সহযোগিতা করুন।",
    icon: Globe,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="container-custom flex h-[76px] items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="GUB MATE লোগো"
              width={72}
              height={72}
              className="h-16 w-16 object-contain"
            />

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                GUB <span className="text-blue-600">MATE</span>
              </h1>
              <p className="text-[10px] font-semibold tracking-[2px] text-slate-400">
                ক্যাম্পাস কমিউনিটি
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link href="/" className="text-sm font-semibold text-blue-600">
              হোম
            </Link>
            <Link
              href="#features"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              ঘুরে দেখুন
            </Link>
            <Link
              href="#news-events"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              সংবাদ ও অনুষ্ঠান
            </Link>
            <Link
              href="#campus"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              আমাদের ক্যাম্পাস
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              যেভাবে কাজ করে
            </Link>
          </nav>

          <AuthActions />

          <MobileMenu />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#f8faff]">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="container-custom relative grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up lg:translate-x-16">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
              <Sparkles size={15} className="text-blue-600" />
              <span className="text-xs font-bold tracking-wide text-blue-700">
                আমাদের বিশ্ববিদ্যালয়, আমাদের এক কমিউনিটি
              </span>
            </div>

            <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              আমাদের ক্যাম্পাস।
              <br />
              আমাদের মানুষ।
              <br />
              <span className="gradient-text">আমাদের কমিউনিটি।</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              GUB MATE-এ স্বাগতম — শিক্ষার্থীদের জন্য একটি সংযুক্ত ক্যাম্পাস
              কমিউনিটি, যেখানে সবাই নতুন সুযোগ খুঁজে পাবে, একে অপরকে সহযোগিতা
              করবে এবং ক্যাম্পাস জীবনকে আরও সুন্দর করে তুলবে।
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#join"
                className="flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                কমিউনিটি ঘুরে দেখুন
                <ArrowRight size={19} />
              </Link>

              <Link
                href="#features"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
              >
                সকল সুবিধা জানুন
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                শিক্ষার্থীদের জন্য তৈরি
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-emerald-500" />
                কমিউনিটির শক্তিতে পরিচালিত
              </span>
              <span className="flex items-center gap-2">
                <Users size={17} className="text-emerald-500" />
                জিইউবি শিক্ষার্থীদের জন্য
              </span>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-[590px] animate-float">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-blue-200/60 to-violet-200/50 blur-2xl" />

            <div className="relative overflow-hidden rounded-[30px] border-[8px] border-white shadow-2xl shadow-blue-900/10">
              <Image
                src="/campus1.png"
                alt="গ্রিন ইউনিভার্সিটি ক্যাম্পাস"
                width={900}
                height={650}
                priority
                className="h-[350px] w-full object-cover sm:h-[460px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-200">
                  <MapPin size={16} />
                  গ্রিন ইউনিভার্সিটি অব বাংলাদেশ
                </div>
                <h3 className="text-2xl font-bold sm:text-3xl">
                  একটি ক্যাম্পাস। অফুরন্ত সম্ভাবনা।
                </h3>
                <p className="mt-2 text-sm text-white/75">
                  আমাদের শিক্ষার্থী কমিউনিটিকে আরও কাছাকাছি নিয়ে আসছি।
                </p>
              </div>
            </div>

            <div className="absolute -left-5 top-12 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-rose-50 p-3 text-rose-500">
                  <Heart size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    একে অপরকে সহযোগিতা করি
                  </p>
                  <p className="text-xs text-slate-500">
                    ঐক্যেই আমাদের শক্তি
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-16 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Users size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    ক্যাম্পাসের বন্ধন
                  </p>
                  <p className="text-xs text-slate-500">
                    খুঁজে নিন আপনার আপনজনদের
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UNIVERSITY STATISTICS */}
      <section className="relative z-10 bg-white py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-3xl border border-blue-100 bg-blue-50/60 p-7 text-center transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-3xl font-extrabold tracking-tight text-blue-700 sm:text-4xl">
                ৬,৮৭৮+
              </h3>
              <p className="mt-3 text-sm font-semibold text-slate-600">
                শিক্ষার্থী
              </p>
            </div>

            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-7 text-center transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-3xl font-extrabold tracking-tight text-emerald-700 sm:text-4xl">
                ২৯৫+
              </h3>
              <p className="mt-3 text-sm font-semibold text-slate-600">
                শিক্ষক ও শিক্ষাকর্মী
              </p>
            </div>

            <div className="rounded-3xl border border-violet-100 bg-violet-50/60 p-7 text-center transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-3xl font-extrabold tracking-tight text-violet-700 sm:text-4xl">
                ৭,৮৪৬+
              </h3>
              <p className="mt-3 text-sm font-semibold text-slate-600">
                স্নাতক সম্পন্নকারী
              </p>
            </div>

            <div className="rounded-3xl border border-amber-100 bg-amber-50/60 p-7 text-center transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-3xl font-extrabold tracking-tight text-amber-700 sm:text-4xl">
                ৭৮৫+
              </h3>
              <p className="mt-3 text-sm font-semibold text-slate-600">
                গবেষণাপত্র
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION STRIP */}
      <section className="border-y border-slate-100 bg-white">
        <div className="container-custom grid gap-8 py-10 md:grid-cols-3">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
              <Users size={25} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                একটি শিক্ষার্থী কমিউনিটি
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                জিইউবির শিক্ষার্থীদের একত্রিত করা
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
              <HandHeart size={25} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                একে অপরকে সহযোগিতা
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                সুযোগ ও পারস্পরিক সহযোগিতা
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-violet-50 p-3 text-violet-600">
              <Sparkles size={25} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                একসঙ্গে এগিয়ে চলা
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                আরও সুন্দর ক্যাম্পাস জীবন
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="section-label">
              <Sparkles size={14} />
              আপনি যা করতে পারবেন
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              ক্যাম্পাসের প্রয়োজনীয়{" "}
              <span className="gradient-text">সব সুবিধা</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              রক্তদাতা খোঁজা থেকে শুরু করে নতুন সুযোগ আবিষ্কার—শিক্ষার্থীদের
              প্রয়োজনীয় সেবা ও সুবিধা এখন এক জায়গায়।
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Link
                  href="#join"
                  key={feature.title}
                  className="feature-card group flex flex-col p-6"
                >
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}
                  >
                    <Icon size={26} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-blue-600">
                    {feature.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-bold text-blue-600">
                    ঘুরে দেখুন
                    <ArrowUpRight
                      size={16}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FACULTIES AND DEPARTMENTS */}
      <section id="faculties" className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="section-label">শিক্ষার উৎকর্ষ</span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              ঘুরে দেখুন আমাদের{" "}
              <span className="gradient-text">অনুষদসমূহ।</span>
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              গ্রিন ইউনিভার্সিটি অব বাংলাদেশের বিভিন্ন বিভাগ এবং শিক্ষার সুযোগ
              সম্পর্কে জানুন।
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-blue-100 bg-blue-50/40 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-xs font-bold tracking-widest text-blue-600">
                অনুষদ ০১
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                বিজ্ঞান ও প্রকৌশল অনুষদ
              </h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="rounded-xl bg-white p-3">
                  কম্পিউটার বিজ্ঞান ও প্রকৌশল
                </li>
                <li className="rounded-xl bg-white p-3">
                  তড়িৎ ও ইলেকট্রনিক প্রকৌশল
                </li>
                <li className="rounded-xl bg-white p-3">বস্ত্র প্রকৌশল</li>
                <li className="rounded-xl bg-white p-3">সফটওয়্যার প্রকৌশল</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/40 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-xs font-bold tracking-widest text-emerald-600">
                অনুষদ ০২
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                গ্রিন বিজনেস স্কুল
              </h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="rounded-xl bg-white p-3">ব্যবসায় প্রশাসন</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-violet-100 bg-violet-50/40 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-xs font-bold tracking-widest text-violet-600">
                অনুষদ ০৩
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                কলা ও সামাজিক বিজ্ঞান অনুষদ
              </h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="rounded-xl bg-white p-3">ইংরেজি</li>
                <li className="rounded-xl bg-white p-3">সমাজবিজ্ঞান</li>
                <li className="rounded-xl bg-white p-3">
                  সাংবাদিকতা ও গণমাধ্যম যোগাযোগ
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-amber-100 bg-amber-50/40 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-xs font-bold tracking-widest text-amber-600">
                অনুষদ ০৪
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                আইন অনুষদ
              </h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="rounded-xl bg-white p-3">আইন বিভাগ</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* UNIVERSITY NEWS & EVENTS */}
      <section id="news-events" className="section-padding bg-white">
        <div className="container-custom">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="section-label">
                <CalendarDays size={14} />
                ক্যাম্পাসের সর্বশেষ আপডেট
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                সংবাদ ও <span className="gradient-text">অনুষ্ঠান।</span>
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-500">
                বিশ্ববিদ্যালয়ের বিজ্ঞপ্তি, অর্জন এবং আসন্ন অনুষ্ঠান সম্পর্কে
                আপডেট থাকুন।
              </p>
            </div>
            <span className="text-sm font-semibold text-blue-600">
              গ্রিন ইউনিভার্সিটি অব বাংলাদেশ
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  বিশ্ববিদ্যালয়ের সংবাদ
                </h3>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
                  সর্বশেষ সংবাদ
                </span>
              </div>

              <div className="space-y-4">
                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-xs font-bold text-blue-600">
                    ০৮ নভেম্বর ২০২৬
                  </span>
                  <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                    মেহেরুন নেসার গবেষণাপত্র প্রকাশিত হয়েছে এলসেভিয়ারের
                    ন্যানোটেকনোলজি সাময়িকীতে
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    জিইউবির গবেষণার উৎকর্ষ ও শিক্ষাক্ষেত্রের অর্জন উদ্‌যাপন।
                  </p>
                </article>

                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-xs font-bold text-blue-600">
                    ২৭ সেপ্টেম্বর ২০২৬
                  </span>
                  <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                    সৌরবিদ্যুতের পূর্বাভাসবিষয়ক গবেষণায় iCoNECT ২০২৬-এ
                    স্বীকৃতি পেলেন জিইউবির শিক্ষক
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    গবেষণায় উদ্ভাবন ও অবদানের স্বীকৃতি।
                  </p>
                </article>

                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-xs font-bold text-blue-600">
                    ২৭ সেপ্টেম্বর ২০২৬
                  </span>
                  <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                    ড. মো. লুৎফর রহমানের গবেষণাপত্র প্রকাশিত হয়েছে ভিনডোবোনা
                    সাময়িকীতে
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    জিইউবির গবেষণাক্ষেত্রে আরও একটি উল্লেখযোগ্য অর্জন।
                  </p>
                </article>
              </div>
            </div>

            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  ক্যাম্পাসের অনুষ্ঠান
                </h3>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                  অনুষ্ঠানের তালিকা
                </span>
              </div>

              <div className="space-y-4">
                <article className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="min-w-16 rounded-xl bg-blue-600 p-3 text-center text-white">
                      <span className="block text-2xl font-extrabold">২৮</span>
                      <span className="text-xs font-bold">নভে</span>
                    </div>
                    <div>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
                        আসন্ন
                      </span>
                      <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                        নেক্সটজেন বিডি: আগামীর প্রকৌশল ২.০
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">
                        ২৮ নভেম্বর ২০২৬
                      </p>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="flex items-start gap-4">
                    <div className="min-w-16 rounded-xl bg-slate-200 p-3 text-center text-slate-600">
                      <span className="block text-2xl font-extrabold">০৮</span>
                      <span className="text-xs font-bold">নভে</span>
                    </div>
                    <div>
                      <span className="rounded-full bg-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600">
                        সম্পন্ন
                      </span>
                      <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                        টেক্স-ফেস্ট ২০২৬: পুরস্কার বিতরণী অনুষ্ঠান
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">
                        ০৮ নভেম্বর ২০২৬
                      </p>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="flex items-start gap-4">
                    <div className="min-w-16 rounded-xl bg-slate-200 p-3 text-center text-slate-600">
                      <span className="block text-2xl font-extrabold">০৬</span>
                      <span className="text-xs font-bold">নভে</span>
                    </div>
                    <div>
                      <span className="rounded-full bg-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600">
                        সম্পন্ন
                      </span>
                      <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                        টেক্স-ফেস্ট ২০২৬: সাংস্কৃতিক ও ফ্যাশন আয়োজন
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">
                        ০৬ নভেম্বর ২০২৬
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAMPUS GALLERY */}
      <section id="campus" className="section-padding bg-[#f8faff]">
        <div className="container-custom">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="section-label">
                <MapPin size={14} />
                আমাদের বিশ্ববিদ্যালয়
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                যে ক্যাম্পাসকে আমরা বলি{" "}
                <span className="gradient-text">নিজের ঘর।</span>
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-slate-500">
                শ্রেণিকক্ষ ও ভবনের বাইরেও আমাদের বিশ্ববিদ্যালয় বন্ধুত্ব,
                স্মৃতি, শিক্ষা এবং নতুন সম্ভাবনার এক সুন্দর জায়গা।
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
              <MapPin size={17} />
              গ্রিন ইউনিভার্সিটি অব বাংলাদেশ
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="group relative h-[300px] overflow-hidden rounded-3xl shadow-lg md:h-[360px]">
              <Image
                src="/campus1.png"
                alt="গ্রিন ইউনিভার্সিটি ক্যাম্পাসের দৃশ্য এক"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="campus-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-bold">আমাদের ক্যাম্পাস</p>
                <p className="text-sm text-white/80">
                  যেখানে সম্পর্কের শুরু
                </p>
              </div>
            </div>

            <div className="group relative h-[300px] overflow-hidden rounded-3xl shadow-lg md:h-[360px]">
              <Image
                src="/campus2.png"
                alt="গ্রিন ইউনিভার্সিটি ক্যাম্পাসের দৃশ্য দুই"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="campus-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-bold">ক্যাম্পাস জীবন</p>
                <p className="text-sm text-white/80">
                  স্মৃতিগুলো থেকে যায় আজীবন
                </p>
              </div>
            </div>

            <div className="group relative h-[300px] overflow-hidden rounded-3xl shadow-lg md:h-[360px]">
              <Image
                src="/campus3.png"
                alt="গ্রিন ইউনিভার্সিটি ক্যাম্পাসের দৃশ্য তিন"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="campus-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-bold">শিক্ষার্থী কমিউনিটি</p>
                <p className="text-sm text-white/80">
                  একসঙ্গে এগিয়ে চলা
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="section-label">
              <Sparkles size={14} />
              সহজ ও সাবলীল
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              শুরু করুন মাত্র{" "}
              <span className="gradient-text">তিনটি ধাপে</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              মাত্র কয়েকটি ধাপেই যুক্ত হোন আপনার ক্যাম্পাস কমিউনিটিতে।
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-900/5"
                >
                  <span className="absolute right-7 top-6 text-4xl font-black text-slate-100">
                    {step.number}
                  </span>

                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={29} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMUNITY CTA */}
      <section id="join" className="px-4 pb-20">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-7 py-16 text-center shadow-2xl shadow-blue-900/20 sm:px-14 sm:py-20">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/10" />

            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur">
                <GraduationCap size={34} />
              </div>

              <span className="text-xs font-bold tracking-[3px] text-blue-100">
                আপনার ক্যাম্পাস। আপনার মানুষ।
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                আপনার বিশ্ববিদ্যালয় জীবন
                <br />
                হোক একটি সুন্দর কমিউনিটির অংশ।
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-8 text-blue-100">
                সহপাঠীদের সঙ্গে যুক্ত হোন, নতুন সুযোগ আবিষ্কার করুন এবং
                বিশ্ববিদ্যালয় জীবনের প্রতিটি মুহূর্তকে আরও অর্থবহ করে তুলুন।
              </p>

              <Link
                href="#features"
                className="mx-auto mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
              >
                ঘুরে দেখুন GUB MATE
                <ArrowRight size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-slate-950 text-white">
        <div className="container-custom py-14">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="GUB MATE লোগো"
                  width={72}
                  height={72}
                  className="h-16 w-16 object-contain"
                />

                <div>
                  <h3 className="text-xl font-extrabold">
                    GUB <span className="text-blue-400">MATE</span>
                  </h3>
                  <p className="text-[10px] font-semibold tracking-[2px] text-slate-400">
                    ক্যাম্পাস কমিউনিটি
                  </p>
                </div>
              </Link>

              <p className="mt-6 max-w-md text-sm leading-8 text-slate-400">
                গ্রিন ইউনিভার্সিটি অব বাংলাদেশের শিক্ষার্থীদের জন্য একটি
                সংযুক্ত কমিউনিটি। একসঙ্গে খুঁজুন, যুক্ত হোন, সহযোগিতা করুন
                এবং এগিয়ে যান।
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                <MapPin size={16} className="text-blue-400" />
                গ্রিন ইউনিভার্সিটি অব বাংলাদেশ, বাংলাদেশ
              </div>
            </div>

            <div>
              <h4 className="mb-5 font-bold">ঘুরে দেখুন</h4>
              <div className="flex flex-col gap-4 text-sm text-slate-400">
                <Link href="#features" className="transition hover:text-white">
                  কমিউনিটির সুবিধাসমূহ
                </Link>
                <Link href="#campus" className="transition hover:text-white">
                  আমাদের ক্যাম্পাস
                </Link>
                <Link
                  href="#how-it-works"
                  className="transition hover:text-white"
                >
                  যেভাবে কাজ করে
                </Link>
                <Link
                  href="#news-events"
                  className="transition hover:text-white"
                >
                  সংবাদ ও অনুষ্ঠান
                </Link>
              </div>
            </div>

            <div>
              <h4 className="mb-5 font-bold">কমিউনিটি</h4>
              <div className="flex flex-col gap-4 text-sm text-slate-400">
                <Link href="#join" className="transition hover:text-white">
                  কমিউনিটিতে যোগ দিন
                </Link>
                <Link href="#features" className="transition hover:text-white">
                  শিক্ষার্থী সেবাসমূহ
                </Link>
                <Link href="#join" className="transition hover:text-white">
                  শুরু করুন
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-sm text-slate-500 sm:flex-row sm:items-center">
            <p>© ২০২৬ GUB MATE. সর্বস্বত্ব সংরক্ষিত।</p>

            <p className="font-medium">
              শিক্ষার্থীদের জন্য তৈরি, কমিউনিটির শক্তিতে পরিচালিত।
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

