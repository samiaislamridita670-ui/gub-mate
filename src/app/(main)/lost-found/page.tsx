"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Search, Plus, MapPin, Phone, Clock, Package,
  CheckCircle2, Trash2, X, Loader2, AlertCircle,
} from "lucide-react";

type Listing = {
  id: string;
  userId: string;
  title: string;
  description: string;
  type: string;
  category: string;
  location: string;
  contact: string;
  image: string | null;
  isResolved: boolean;
  createdAt: string;
  user: {
    id: string;
    name: string;
    image: string | null;
    department: string | null;
    studentId: string | null;
  };
};

const initialForm = {
  title: "",
  description: "",
  type: "LOST",
  category: "",
  location: "",
  contact: "",
  image: "",
};

const categories = [
  "আইডি কার্ড",
  "মোবাইল",
  "ল্যাপটপ",
  "ব্যাগ",
  "বই ও খাতা",
  "চাবি",
  "মানিব্যাগ",
  "অন্যান্য",
];

export default function LostFoundPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("ALL");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadListings = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (type !== "ALL") params.set("type", type);
      if (search.trim()) params.set("location", search.trim());

      const response = await fetch(`/api/lost-found?${params.toString()}`);
      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "পোস্ট লোড করা যায়নি।");
      setListings(data.listings || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, [type, search]);

  useEffect(() => {
    const timer = setTimeout(() => void loadListings(), 250);
    return () => clearTimeout(timer);
  }, [loadListings]);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/get-session")
      .then((res) => res.json())
      .then((data) => {
        if (active) setUserId(data?.user?.id || "");
      })
      .catch(() => {
        if (active) setUserId("");
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/lost-found", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "পোস্ট করা যায়নি।");

      setMessage("আপনার পোস্ট সফলভাবে প্রকাশিত হয়েছে!");
      setForm(initialForm);
      setShowForm(false);
      await loadListings();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setSubmitting(false);
    }
  }

  async function updateStatus(id: string, isResolved: boolean) {
    try {
      const response = await fetch(`/api/lost-found/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isResolved }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "আপডেট করা যায়নি।");
      setMessage("পোস্টের স্ট্যাটাস আপডেট হয়েছে।");
      await loadListings();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    }
  }

  async function deleteListing(id: string) {
    if (!window.confirm("আপনি কি নিশ্চিতভাবে পোস্টটি ডিলিট করতে চান?")) return;

    try {
      const response = await fetch(`/api/lost-found/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "ডিলিট করা যায়নি।");
      setMessage("পোস্ট ডিলিট হয়েছে।");
      await loadListings();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-800 px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <Package size={16} /> ক্যাম্পাস Lost & Found
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            হারানো জিনিস খুঁজুন,
            <br />
            পাওয়া জিনিস ফিরিয়ে দিন।
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            ক্যাম্পাসে কোনো কিছু হারিয়ে গেলে বা কারও হারানো জিনিস খুঁজে পেলে
            GUB MATE-এ পোস্ট করুন। একে অপরকে সাহায্য করুন।
          </p>
          <button
            onClick={() => {
              setError("");
              setShowForm(true);
            }}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-blue-900 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            <Plus size={19} /> নতুন পোস্ট করুন
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        {message && (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {message}
            <button onClick={() => setMessage("")}><X size={18} /></button>
          </div>
        )}
        {error && (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span className="flex items-center gap-2"><AlertCircle size={18} />{error}</span>
            <button onClick={() => setError("")}><X size={18} /></button>
          </div>
        )}

        <section className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="লোকেশন দিয়ে খুঁজুন..."
              className={`${inputClass} pl-11`}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              ["ALL", "সব পোস্ট"],
              ["LOST", "হারিয়েছে"],
              ["FOUND", "পাওয়া গেছে"],
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setType(value)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  type === value
                    ? "bg-blue-700 text-white shadow"
                    : "bg-slate-100 text-slate-600 hover:bg-blue-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        <div className="mb-5 mt-8 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">সাম্প্রতিক পোস্ট</h2>
          <span className="text-sm text-slate-500">{listings.length} টি পোস্ট</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20 text-blue-700">
            <Loader2 className="animate-spin" size={32} />
          </div>
        ) : listings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Package className="mx-auto mb-4 text-slate-300" size={48} />
            <h3 className="text-lg font-bold text-slate-700">কোনো পোস্ট পাওয়া যায়নি</h3>
            <p className="mt-2 text-sm text-slate-500">নতুন পোস্ট দিয়ে শুরু করতে পারেন।</p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {listings.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {item.image && (
                  <div className="h-48 overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  </div>
                )}
                <div className="p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                      item.type === "LOST"
                        ? "bg-red-50 text-red-600"
                        : "bg-green-50 text-green-700"
                    }`}>
                      {item.type === "LOST" ? "হারিয়ে গেছে" : "পাওয়া গেছে"}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{item.description}</p>

                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
                    <p className="flex items-center gap-2"><MapPin size={16} />{item.location}</p>
                    <p className="flex items-center gap-2"><Phone size={16} />{item.contact}</p>
                    <p className="flex items-center gap-2"><Clock size={16} />
                      {new Date(item.createdAt).toLocaleDateString("bn-BD")}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                      {item.user.name?.charAt(0) || "S"}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">{item.user.name}</p>
                      <p className="text-xs text-slate-500">{item.user.department || "GUB Student"}</p>
                    </div>
                    {item.userId === userId && (
                      <div className="flex gap-1">
                        <button
                          title="Resolved"
                          onClick={() => void updateStatus(item.id, true)}
                          className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                        >
                          <CheckCircle2 size={19} />
                        </button>
                        <button
                          title="Delete"
                          onClick={() => void deleteListing(item.id)}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={19} />
                        </button>
                      </div>
                    )}
                  </div>
                  <a
                    href={`tel:${item.contact.replace(/[^\d+]/g, "")}`}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                  >
                    <Phone size={16} /> যোগাযোগ করুন
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 rounded-2xl bg-blue-50 p-6 text-center">
          <h3 className="font-bold text-blue-950">আপনার জিনিসটি কি খুঁজে পেয়েছেন?</h3>
          <p className="mt-2 text-sm text-blue-800">পোস্টটি Resolved করে অন্যদের জানিয়ে দিন।</p>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">নতুন পোস্ট তৈরি করুন</h2>
                <p className="mt-1 text-sm text-slate-500">সঠিক তথ্য দিয়ে ফর্মটি পূরণ করুন।</p>
              </div>
              <button onClick={() => setShowForm(false)} className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["LOST", "আমি হারিয়েছি"],
                  ["FOUND", "আমি পেয়েছি"],
                ].map(([value, label]) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() => setForm({ ...form, type: value })}
                    className={`rounded-xl border p-3 text-sm font-bold ${
                      form.type === value
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <input required maxLength={120} placeholder="জিনিসের নাম / শিরোনাম" className={inputClass}
                value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />

              <select required className={inputClass} value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="">ক্যাটাগরি নির্বাচন করুন</option>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>

              <textarea required maxLength={3000} rows={3} placeholder="বিস্তারিত বর্ণনা লিখুন..."
                className={inputClass} value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })} />

              <input required maxLength={150} placeholder="কোথায় হারিয়েছে / পেয়েছেন?"
                className={inputClass} value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })} />

              <input required maxLength={40} placeholder="যোগাযোগের ফোন নম্বর"
                className={inputClass} value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })} />

              <input type="url" placeholder="ছবির URL (ঐচ্ছিক)" className={inputClass}
                value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />

              <button disabled={submitting} type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-3.5 font-bold text-white transition hover:bg-blue-800 disabled:opacity-60">
                {submitting ? <Loader2 className="animate-spin" size={19} /> : <Plus size={19} />}
                {submitting ? "পোস্ট হচ্ছে..." : "পোস্ট প্রকাশ করুন"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}