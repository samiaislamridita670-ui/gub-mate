"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  Search, Plus, BriefcaseBusiness, Code2, Palette, BookOpen,
  Camera, Wrench, X, Phone, ExternalLink, Trash2, Eye,
  Loader2, Sparkles, Filter, CheckCircle2
} from "lucide-react";

type Listing = {
  id: string;
  userId: string;
  title: string;
  category: string;
  description: string;
  skills: string;
  price: number | null;
  experience: string | null;
  portfolio: string | null;
  contact: string;
  isAvailable: boolean;
  createdAt: string;
  user: {
    id: string;
    name: string;
    image: string | null;
    department: string | null;
  };
};

const categories = [
  "সব ক্যাটাগরি",
  "Web Development",
  "Graphic Design",
  "Programming",
  "Teaching",
  "Content Writing",
  "Photography",
  "Video Editing",
  "Digital Marketing",
  "Other",
];

const icons = [Code2, Palette, BookOpen, Camera, Wrench, BriefcaseBusiness];

export default function SkillsPage() {
  const session = authClient.useSession();
  const currentUserId = session.data?.user?.id;

  const [listings, setListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("সব ক্যাটাগরি");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "Web Development",
    description: "",
    skills: "",
    price: "",
    experience: "",
    portfolio: "",
    contact: "",
  });

  const loadListings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (category !== "সব ক্যাটাগরি") params.set("category", category);

      const response = await fetch(`/api/skills?${params.toString()}`);
      const data = await response.json();

      if (response.ok) setListings(data.listings || []);
      else setMessage(data.message || "তথ্য লোড করা যায়নি।");
    } catch {
      setMessage("সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না।");
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    const timer = setTimeout(() => loadListings(), 350);
    return () => clearTimeout(timer);
  }, [loadListings]);

  async function createListing(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: form.price.trim() ? Number(form.price) : null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "পোস্ট তৈরি করা যায়নি।");
        return;
      }

      setMessage("আপনার সার্ভিস সফলভাবে প্রকাশ হয়েছে!");
      setShowForm(false);
      setForm({
        title: "",
        category: "Web Development",
        description: "",
        skills: "",
        price: "",
        experience: "",
        portfolio: "",
        contact: "",
      });
      await loadListings();
    } catch {
      setMessage("সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না।");
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleAvailability(item: Listing) {
    const response = await fetch(`/api/skills/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAvailable: !item.isAvailable }),
    });

    if (response.ok) {
      setListings((previous) =>
        previous.map((listing) =>
          listing.id === item.id
            ? { ...listing, isAvailable: !item.isAvailable }
            : listing
        )
      );
    } else {
      setMessage("স্ট্যাটাস পরিবর্তন করা যায়নি।");
    }
  }

  async function deleteListing(id: string) {
    if (!window.confirm("আপনি কি এই সার্ভিসটি ডিলিট করতে চান?")) return;

    const response = await fetch(`/api/skills/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      setListings((previous) => previous.filter((item) => item.id !== id));
      setMessage("সার্ভিসটি ডিলিট হয়েছে।");
    } else {
      setMessage("ডিলিট করা যায়নি।");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-blue-900 to-violet-800 px-6 py-12 text-white sm:px-10 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} /> GUB MATE Skill Community
            </span>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              তোমার দক্ষতাই হোক <br /> তোমার পরিচয়!
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
              নিজের দক্ষতা শেয়ার করো, সার্ভিস অফার করো এবং Green University
              পরিবারের অন্য শিক্ষার্থীদের সঙ্গে কাজের সুযোগ তৈরি করো।
            </p>
            <button
              onClick={() => {
                setMessage("");
                setShowForm(true);
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-900 transition hover:bg-blue-50"
            >
              <Plus size={19} /> নিজের সার্ভিস পোস্ট করো
            </button>
          </div>
          <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-28 right-24 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />
        </section>

        <section className="mt-10">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-blue-700">STUDENT TALENT</p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Skills & Services
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                ক্যাম্পাসের শিক্ষার্থীদের দক্ষতা ও সার্ভিস খুঁজে নাও।
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <BriefcaseBusiness size={17} />
              {listings.length} টি সার্ভিস
            </div>
          </div>

          <div className="mb-7 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_240px]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="দক্ষতা, সার্ভিস বা নাম দিয়ে খুঁজুন..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>

          {message && (
            <div className="mb-5 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
              <span>{message}</span>
              <button onClick={() => setMessage("")} aria-label="Close">
                <X size={17} />
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20 text-blue-700">
              <Loader2 className="animate-spin" size={32} />
            </div>
          ) : listings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <BriefcaseBusiness className="mx-auto text-slate-300" size={42} />
              <h3 className="mt-4 text-lg font-bold text-slate-800">কোনো সার্ভিস পাওয়া যায়নি</h3>
              <p className="mt-2 text-sm text-slate-500">প্রথম সার্ভিসটি তুমি পোস্ট করতে পারো!</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((item, index) => {
                const Icon = icons[index % icons.length];
                const isOwner = currentUserId === item.userId;

                return (
                  <article key={item.id} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-start justify-between">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                        <Icon size={23} />
                      </div>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{item.description}</p>

                    <div className="mt-4 rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-semibold text-slate-500">দক্ষতা</p>
                      <p className="mt-1 text-sm text-slate-700">{item.skills}</p>
                    </div>

                    {item.experience && (
                      <p className="mt-3 text-sm text-slate-500">অভিজ্ঞতা: {item.experience}</p>
                    )}

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-xs text-slate-500">সার্ভিস মূল্য</p>
                        <p className="mt-1 font-bold text-blue-800">
                          {item.price === null ? "আলোচনা সাপেক্ষে" : `৳${item.price.toLocaleString("en-IN")}`}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-slate-800">{item.user.name}</p>
                        <p className="text-xs text-slate-500">{item.user.department || "GUB Student"}</p>
                      </div>
                    </div>

                    {item.portfolio && (
                      <a href={item.portfolio} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline">
                        <Eye size={16} /> Portfolio দেখুন <ExternalLink size={14} />
                      </a>
                    )}

                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      <a
                        href={`tel:${item.contact}`}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                      >
                        <Phone size={16} /> যোগাযোগ
                      </a>

                      {isOwner && (
                        <>
                          <button
                            onClick={() => toggleAvailability(item)}
                            className="rounded-xl border border-slate-200 px-3 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            title="সার্ভিসের স্ট্যাটাস পরিবর্তন"
                          >
                            {item.isAvailable ? "বন্ধ করুন" : "চালু করুন"}
                          </button>
                          <button
                            onClick={() => deleteListing(item.id)}
                            className="rounded-xl border border-red-100 px-3 py-3 text-red-600 hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 size={17} />
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4">
            <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">নতুন সার্ভিস পোস্ট</h2>
                  <p className="mt-1 text-sm text-slate-500">তোমার দক্ষতা সম্পর্কে বিস্তারিত দাও।</p>
                </div>
                <button onClick={() => setShowForm(false)} className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200">
                  <X size={20} />
                </button>
              </div>

              {!session.data?.user ? (
                <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                  সার্ভিস পোস্ট করতে প্রথমে লগইন করতে হবে।
                </p>
              ) : (
                <form onSubmit={createListing} className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                    সার্ভিসের নাম *
                    <input required maxLength={150} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="যেমন: Professional Website Design" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500" />
                  </label>

                  <label className="text-sm font-semibold text-slate-700">
                    ক্যাটাগরি *
                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-blue-500">
                      {categories.filter((item) => item !== "সব ক্যাটাগরি").map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>

                  <label className="text-sm font-semibold text-slate-700">
                    মূল্য (৳)
                    <input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="খালি রাখলে আলোচনা সাপেক্ষে" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500" />
                  </label>

                  <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                    বিস্তারিত বিবরণ *
                    <textarea required maxLength={5000} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="তোমার সার্ভিস সম্পর্কে বিস্তারিত লেখো..." className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500" />
                  </label>

                  <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                    দক্ষতা *
                    <input required maxLength={500} value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="যেমন: HTML, CSS, React, Next.js" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500" />
                  </label>

                  <label className="text-sm font-semibold text-slate-700">
                    অভিজ্ঞতা
                    <input maxLength={100} value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="যেমন: ১ বছর" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500" />
                  </label>

                  <label className="text-sm font-semibold text-slate-700">
                    যোগাযোগ নম্বর *
                    <input required maxLength={100} value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="01XXXXXXXXX" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500" />
                  </label>

                  <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                    Portfolio URL
                    <input type="url" value={form.portfolio} onChange={(e) => setForm({ ...form, portfolio: e.target.value })} placeholder="https://yourportfolio.com" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500" />
                  </label>

                  <div className="mt-2 flex gap-3 sm:col-span-2">
                    <button type="button" onClick={() => setShowForm(false)} className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-slate-700 hover:bg-slate-50">
                      বাতিল
                    </button>
                    <button disabled={submitting} type="submit" className="flex-1 rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
                      {submitting ? "প্রকাশ হচ্ছে..." : "সার্ভিস প্রকাশ করো"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}