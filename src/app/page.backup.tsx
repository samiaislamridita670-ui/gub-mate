import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/layout/MobileMenu";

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
  Bell,
  Users,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Menu,
  Sparkles,
  Globe,
  CalendarDays,
} from "lucide-react";

const features = [
  {
    title: "Blood Donation",
    description:
      "Find blood donors, respond to emergencies and help save lives in our university community.",
    icon: Heart,
    color: "bg-rose-50 text-rose-600",
  },
  {
    title: "House Rent",
    description:
      "Discover student-friendly rooms, flats, mess and seats near your campus.",
    icon: HomeIcon,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Lost & Found",
    description:
      "Lost something on campus? Help others find their belongings and recover yours.",
    icon: Search,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Marketplace",
    description:
      "Buy, sell or exchange books, gadgets and everyday essentials with students.",
    icon: ShoppingBag,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Jobs & Internships",
    description:
      "শিক্ষার্থীদের জন্য ইন্টার্নশিপ, খণ্ডকালীন চাকরি এবং ক্যারিয়ারের সুযোগ খুঁজুন।",
    icon: BriefcaseBusiness,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Tuition Finder",
    description:
      "বিশ্বস্ত গৃহশিক্ষক খুঁজছেন এমন শিক্ষার্থী ও পরিবারের সঙ্গে যোগাযোগ করুন।",
    icon: GraduationCap,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Skills & Services",
    description:
      "Showcase your skills, offer services and connect with potential clients.",
    icon: HandHeart,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Study Resources",
    description:
      "Share useful academic resources, notes and learning materials.",
    icon: BookOpen,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Student Community",
    description:
      "Meet fellow students, share ideas and build meaningful campus connections.",
    icon: Users,
    color: "bg-pink-50 text-pink-600",
  },
  {
    title: "Messages & Updates",
    description:
      "Stay connected through conversations and important community notifications.",
    icon: MessageCircle,
    color: "bg-teal-50 text-teal-600",
  },
];

const steps = [
  {
    number: "01",
    title: "Join the Community",
    description:
      "অ্যাকাউন্ট তৈরি করুন এবং GUB শিক্ষার্থী কমিউনিটির অংশ হয়ে উঠুন।",
    icon: Users,
  },
  {
    number: "02",
    title: "ঘুরে দেখুন Opportunities",
    description:
      "ক্যাম্পাসের বিভিন্ন সেবা, উপকরণ ও সুযোগ খুঁজে নিন।",
    icon: Search,
  },
  {
    number: "03",
    title: "Connect & Grow",
    description:
      "শিক্ষার্থীদের সঙ্গে যুক্ত হোন, সুযোগ ভাগ করে নিন এবং একে অপরকে সহযোগিতা করুন।",
    icon: Globe,
  },
];

export default function হোম() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="container-custom flex h-[76px] items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center">
              <Image src="/logo.png" alt="GUB MATE logo" width={88} height={88} className="h-[88px] w-[88px] object-contain" />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                GUB <span className="text-blue-600">MATE</span>
              </h1>
              <p className="text-[10px] font-semibold tracking-[2px] text-slate-400">
                CAMPUS COMMUNITY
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

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              href="#join"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              লগইন
            </Link>

            <Link
              href="#join"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              কমিউনিটিতে যোগ দিন
              <ArrowUpRight size={16} />
            </Link>
          </div>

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
                our UNIVERSITY, ONE COMMUNITY
              </span>
            </div>

            <h2 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-6xl lg:text-[68px]">
              our Campus.
              <br />
              Our People.
              <br />
              <span className="gradient-text">Our Community.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Welcome to GUB MATE — a connected university community where
              students discover opportunities, help each other and make campus
              life better.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#join"
                className="flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                ঘুরে দেখুন Community
                <ArrowRight size={19} />
              </Link>

              <Link
                href="#features"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
              >
                Discover Features
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Student-focused
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-emerald-500" />
                Community-driven
              </span>
              <span className="flex items-center gap-2">
                <Users size={17} className="text-emerald-500" />
                Built for GUB
              </span>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-[590px] animate-float">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-blue-200/60 to-violet-200/50 blur-2xl" />

            <div className="relative overflow-hidden rounded-[30px] border-[8px] border-white shadow-2xl shadow-blue-900/10">
              <Image
                src="/campus1.png"
                alt="Green University campus"
                width={900}
                height={650}
                priority
                className="h-[350px] w-full object-cover sm:h-[460px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-200">
                  <MapPin size={16} />
                  Green University of Bangladesh
                </div>
                <h3 className="text-2xl font-bold sm:text-3xl">
                  One Campus. Endless Possibilities.
                </h3>
                <p className="mt-2 text-sm text-white/75">
                  Bringing our student community closer together.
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
                    Help Each Other
                  </p>
                  <p className="text-xs text-slate-500">
                    Together we are stronger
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
                    Campus Connections
                  </p>
                  <p className="text-xs text-slate-500">
                    Meet your people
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
              <h3 className="text-3xl font-extrabold tracking-tight text-blue-700 sm:text-4xl">6,878+</h3>
              <p className="mt-3 text-sm font-semibold text-slate-600">Students</p>
            </div>

            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-7 text-center transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-3xl font-extrabold tracking-tight text-emerald-700 sm:text-4xl">295+</h3>
              <p className="mt-3 text-sm font-semibold text-slate-600">Faculty Members</p>
            </div>

            <div className="rounded-3xl border border-violet-100 bg-violet-50/60 p-7 text-center transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-3xl font-extrabold tracking-tight text-violet-700 sm:text-4xl">7,846+</h3>
              <p className="mt-3 text-sm font-semibold text-slate-600">Graduates</p>
            </div>

            <div className="rounded-3xl border border-amber-100 bg-amber-50/60 p-7 text-center transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-3xl font-extrabold tracking-tight text-amber-700 sm:text-4xl">785+</h3>
              <p className="mt-3 text-sm font-semibold text-slate-600">Research Papers</p>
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
              <h3 className="font-bold text-slate-900">One Student Community</h3>
              <p className="mt-1 text-sm text-slate-500">
                Connecting GUB students
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
              <HandHeart size={25} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Helping Each Other</h3>
              <p className="mt-1 text-sm text-slate-500">
                Opportunities and support
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-violet-50 p-3 text-violet-600">
              <Sparkles size={25} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Growing Together</h3>
              <p className="mt-1 text-sm text-slate-500">
                A better campus experience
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
              ক্যাম্পাসের সকল প্রয়োজনীয় সুবিধা
              <span className="gradient-text"> Campus Needs</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              From finding a blood donor to discovering your next opportunity,
              GUB MATE brings essential student services together in one place.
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
            <span className="section-label">ACADEMIC EXCELLENCE</span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              ঘুরে দেখুন Our <span className="gradient-text">Faculties.</span>
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              গ্রিন ইউনিভার্সিটি অব বাংলাদেশের বিভিন্ন বিভাগ এবং শিক্ষার সুযোগ সম্পর্কে জানুন।
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-blue-100 bg-blue-50/40 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Faculty 01</span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">Faculty of Science and Engineering</h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="rounded-xl bg-white p-3">Computer Science and Engineering</li>
                <li className="rounded-xl bg-white p-3">Electrical and Electronics Engineering</li>
                <li className="rounded-xl bg-white p-3">Textile Engineering</li>
                <li className="rounded-xl bg-white p-3">Software Engineering</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/40 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Faculty 02</span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">Green Business School</h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="rounded-xl bg-white p-3">Business Administration</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-violet-100 bg-violet-50/40 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-violet-600">Faculty 03</span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">Faculty of Arts & Social Sciences</h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="rounded-xl bg-white p-3">English</li>
                <li className="rounded-xl bg-white p-3">Sociology</li>
                <li className="rounded-xl bg-white p-3">Journalism & Media Communication</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-amber-100 bg-amber-50/40 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600">Faculty 04</span>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">Faculty of Law</h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="rounded-xl bg-white p-3">Department of Law</li>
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
                News & <span className="gradient-text">Events.</span>
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-500">
                বিশ্ববিদ্যালয়ের বিজ্ঞপ্তি, অর্জন এবং আসন্ন অনুষ্ঠান সম্পর্কে আপডেট থাকুন।
              </p>
            </div>
            <span className="text-sm font-semibold text-blue-600">
              Green University of Bangladesh
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-slate-900">University News</h3>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">LATEST UPDATES</span>
              </div>

              <div className="space-y-4">
                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-xs font-bold text-blue-600">08 NOVEMBER 2026</span>
                  <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                    Meherun Nesa Publishes Research Article in Elsevier’s Next Nanotechnology Journal
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Celebrating research excellence and academic achievements at GUB.
                  </p>
                </article>

                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-xs font-bold text-blue-600">27 SEPTEMBER 2026</span>
                  <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                    GUB Lecturer Achieves Recognition at iCoNECT 2026 with Research on Solar PV Forecasting
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Recognizing innovation and contributions to research.
                  </p>
                </article>

                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-xs font-bold text-blue-600">27 SEPTEMBER 2026</span>
                  <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                    Dr. Md. Lutfur Rahman Publishes Research Article in The Vindobona Journal
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    জিইউবির গবেষণাক্ষেত্রে আরও একটি উল্লেখযোগ্য অর্জন।
                  </p>
                </article>
              </div>
            </div>

            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-slate-900">Campus Events</h3>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">অনুষ্ঠানের তালিকা</span>
              </div>

              <div className="space-y-4">
                <article className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="min-w-16 rounded-xl bg-blue-600 p-3 text-center text-white">
                      <span className="block text-2xl font-extrabold">28</span>
                      <span className="text-xs font-bold uppercase">NOV</span>
                    </div>
                    <div>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">UPCOMING</span>
                      <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                        NEXTGEN BD: ENGINEERING TOMORROW v2.0
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">28 November 2026</p>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="flex items-start gap-4">
                    <div className="min-w-16 rounded-xl bg-slate-200 p-3 text-center text-slate-600">
                      <span className="block text-2xl font-extrabold">08</span>
                      <span className="text-xs font-bold uppercase">NOV</span>
                    </div>
                    <div>
                      <span className="rounded-full bg-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600">COMPLETED</span>
                      <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                        TEX-FEST 2026: Prize Giving Ceremony
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">08 November 2026</p>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="flex items-start gap-4">
                    <div className="min-w-16 rounded-xl bg-slate-200 p-3 text-center text-slate-600">
                      <span className="block text-2xl font-extrabold">06</span>
                      <span className="text-xs font-bold uppercase">NOV</span>
                    </div>
                    <div>
                      <span className="rounded-full bg-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600">COMPLETED</span>
                      <h4 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                        TEX-FEST 2026: Threads & Rhythms - Cultural & Fashion Show
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">06 November 2026</p>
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
                A Campus We Call <span className="gradient-text">হোম.</span>
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-slate-500">
                More than classrooms and buildings — our university is a place
                for friendships, memories, learning and opportunities.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
              <MapPin size={17} />
              Green University of Bangladesh
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="group relative h-[300px] overflow-hidden rounded-3xl shadow-lg md:h-[360px]">
              <Image
                src="/campus1.png"
                alt="Green University campus view one"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="campus-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-bold">আমাদের ক্যাম্পাস</p>
                <p className="text-sm text-white/80">Where connections begin</p>
              </div>
            </div>

            <div className="group relative h-[300px] overflow-hidden rounded-3xl shadow-lg md:h-[360px]">
              <Image
                src="/campus2.png"
                alt="Green University campus view two"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="campus-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-bold">Campus Life</p>
                <p className="text-sm text-white/80">Memories that last forever</p>
              </div>
            </div>

            <div className="group relative h-[300px] overflow-hidden rounded-3xl shadow-lg md:h-[360px]">
              <Image
                src="/campus3.png"
                alt="Green University campus view three"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="campus-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-bold">Student Community</p>
                <p className="text-sm text-white/80">Growing together</p>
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
              শুরু করুন in <span className="gradient-text">Three Steps</span>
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
                YOUR CAMPUS. YOUR PEOPLE.
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                আপনার বিশ্ববিদ্যালয় জীবন
                <br />
                হোক একটি সুন্দর কমিউনিটির অংশ।
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-8 text-blue-100">
                Connect with fellow students, discover new opportunities and
                make your university experience more meaningful.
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
                <div className="flex items-center justify-center">
                  <Image src="/logo.png" alt="GUB MATE logo" width={88} height={88} className="h-[88px] w-[88px] object-contain" />
                </div>

                <div>
                  <h3 className="text-xl font-extrabold">
                    GUB <span className="text-blue-400">MATE</span>
                  </h3>
                  <p className="text-[10px] font-semibold tracking-[2px] text-slate-400">
                    CAMPUS COMMUNITY
                  </p>
                </div>
              </Link>

              <p className="mt-6 max-w-md text-sm leading-8 text-slate-400">
                A connected student community for Green University of
                Bangladesh. Discover, connect, help and grow together.
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                <MapPin size={16} className="text-blue-400" />
                Green University of Bangladesh, Bangladesh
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
              </div>
            </div>

            <div>
              <h4 className="mb-5 font-bold">Community</h4>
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
            <p>
              © 2026 GUB MATE. All rights reserved.
            </p>

            <p className="font-medium">
              শিক্ষার্থীদের জন্য তৈরি, কমিউনিটির শক্তিতে পরিচালিত।
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}