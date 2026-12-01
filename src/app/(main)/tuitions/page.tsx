"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  GraduationCap, Search, MapPin, Phone, Plus, X,
  BookOpen, Clock, Wallet, Trash2, Eye
} from "lucide-react";

type Tuition = {
  id: string;
  tutorId: string;
  title: string;
  subject: string;
  classLevel: string;
  medium: string;
  location: string;
  area: string | null;
  monthlyFee: number;
  schedule: string | null;
  description: string;
  phone: string;
  createdAt: string;
  tutor: {
    id: string;
    name: string;
    image: string | null;
    department: string | null;
  };
};

const initialForm = {
  title: "",
  subject: "",
  classLevel: "",
  medium: "Bangla Medium",
  location: "",
  area: "",
  monthlyFee: "",
  schedule: "",
  description: "",
  phone: "",
};

export default function TuitionFinderPage() {
  const [listings, setListings] = useState<Tuition[]>([]);
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [maxFee, setMaxFee] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState("");
  const [form, setForm] = useState(initialForm);

  async function loadListings() {
    setLoading(true);
    try {
      const response = await fetch("/api/tuitions");
      const data = await response.json();
      if (response.ok) setListings(data.listings || []);
      else setMessage(data.message || "তথ্য লোড করা যায়নি।");
    } catch {
      setMessage("সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না।");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadListings();
    fetch("/api/auth/get-session")
      .then((r) => r.json())
      .then((data) => setUserId(data?.user?.id || ""))
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || [
        item.title, item.subject, item.classLevel, item.location, item.description,
      ].some((value) => value.toLowerCase().includes(q));

      const matchesSubject = !subjectFilter ||
        item.subject.toLowerCase().includes(subjectFilter.toLowerCase());

      const matchesLocation = !locationFilter ||
        item.location.toLowerCase().includes(locationFilter.toLowerCase());

      const matchesFee = !maxFee || item.monthlyFee <= Number(maxFee);

      return matchesSearch && matchesSubject && matchesLocation && matchesFee;
    });
  }, [listings, search, subjectFilter, locationFilter, maxFee]);

  async function createListing(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/tuitions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          monthlyFee: Number(form.monthlyFee),
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "পোস্ট তৈরি করা যায়নি।");

      setForm(initialForm);
      setShowForm(false);
      setMessage("আপনার টিউশনি পোস্ট সফলভাবে প্রকাশ হয়েছে!");
      await loadListings();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "সমস্যা হয়েছে।");
    } finally {
      setSaving(false);
    }
  }

  async function updateListing(id: string, isAvailable: boolean) {
    try {
      const response = await fetch(`/api/tuitions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "আপডেট করা যায়নি।");

      setMessage("পোস্ট আপডেট হয়েছে।");
      await loadListings();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "সমস্যা হয়েছে।");
    }
  }

  async function deleteListing(id: string) {
    if (!window.confirm("আপনি কি এই টিউশনি পোস্টটি ডিলিট করতে চান?")) return;

    try {
      const response = await fetch(`/api/tuitions/${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "ডিলিট করা যায়নি।");

      setMessage("পোস্ট ডিলিট হয়েছে।");
      await loadListings();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "সমস্যা হয়েছে।");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 px-4 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-2 text-emerald-200">
            <GraduationCap size={22} />
            <span className="text-sm font-semibold">GUB MATE TUITION FINDER</span>
          </div>

          <h1 className="text-3xl font-bold md:text-5xl">
            টিউশনি খুঁজুন, নিজের দক্ষতা কাজে লাগান
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-emerald-100">
            GUB শিক্ষার্থীদের জন্য টিউশনি খোঁজা এবং পড়ানোর সুযোগ তৈরি করুন
            একটি কমিউনিটির মাধ্যমে।
          </p>

          <button
            onClick={() => setShowForm(true)}
            className="mt-8 flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-emerald-900 hover:bg-emerald-50"
          >
            <Plus size={19} /> টিউশনি পোস্ট করুন
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <div className="-mt-7 grid grid-cols-2 gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-md">
            <BookOpen className="mb-2 text-emerald-600" />
            <p className="text-2xl font-bold text-slate-900">{listings.length}</p>
            <p className="text-sm text-slate-500">সক্রিয় টিউশনি</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-md">
            <GraduationCap className="mb-2 text-blue-600" />
            <p className="text-2xl font-bold text-slate-900">
              {new Set(listings.map((x) => x.subject)).size}
            </p>
            <p className="text-sm text-slate-500">বিভিন্ন বিষয়</p>
          </div>
          <div className="col-span-2 rounded-2xl bg-white p-5 shadow-md md:col-span-1">
            <MapPin className="mb-2 text-orange-600" />
            <p className="text-2xl font-bold text-slate-900">
              {new Set(listings.map((x) => x.location)).size}
            </p>
            <p className="text-sm text-slate-500">কভার করা লোকেশন</p>
          </div>
        </div>

        {message && (
          <div className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
            {message}
            <button onClick={() => setMessage("")}><X size={17} /></button>
          </div>
        )}

        {showForm && (
          <section className="mt-8 rounded-2xl border bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">নতুন টিউশনি পোস্ট</h2>
                <p className="mt-1 text-sm text-slate-500">শিক্ষার্থী বা অভিভাবকের জন্য প্রয়োজনীয় তথ্য দিন।</p>
              </div>
              <button onClick={() => setShowForm(false)} className="rounded-lg p-2 hover:bg-slate-100">
                <X />
              </button>
            </div>

            <form onSubmit={createListing} className="grid gap-4 md:grid-cols-2">
              <input required maxLength={150} placeholder="পোস্টের শিরোনাম" value={form.title}
                onChange={(e) => setForm({...form, title:e.target.value})}
                className="rounded-xl border p-3 text-slate-900" />

              <input required maxLength={100} placeholder="বিষয় (যেমন: Mathematics)" value={form.subject}
                onChange={(e) => setForm({...form, subject:e.target.value})}
                className="rounded-xl border p-3 text-slate-900" />

              <input required maxLength={100} placeholder="ক্লাস (যেমন: Class 8 / SSC)" value={form.classLevel}
                onChange={(e) => setForm({...form, classLevel:e.target.value})}
                className="rounded-xl border p-3 text-slate-900" />

              <select value={form.medium} onChange={(e) => setForm({...form, medium:e.target.value})}
                className="rounded-xl border p-3 text-slate-900">
                <option>Bangla Medium</option>
                <option>English Version</option>
                <option>English Medium</option>
                <option>Madrasa</option>
              </select>

              <input required maxLength={150} placeholder="জেলা / শহর" value={form.location}
                onChange={(e) => setForm({...form, location:e.target.value})}
                className="rounded-xl border p-3 text-slate-900" />

              <input maxLength={150} placeholder="এলাকা (ঐচ্ছিক)" value={form.area}
                onChange={(e) => setForm({...form, area:e.target.value})}
                className="rounded-xl border p-3 text-slate-900" />

              <input required type="number" min="0" max="10000000" placeholder="মাসিক বেতন (৳)" value={form.monthlyFee}
                onChange={(e) => setForm({...form, monthlyFee:e.target.value})}
                className="rounded-xl border p-3 text-slate-900" />

              <input placeholder="ক্লাসের সময়সূচি (ঐচ্ছিক)" value={form.schedule}
                onChange={(e) => setForm({...form, schedule:e.target.value})}
                className="rounded-xl border p-3 text-slate-900" />

              <input required type="tel" maxLength={30} placeholder="যোগাযোগের ফোন নম্বর" value={form.phone}
                onChange={(e) => setForm({...form, phone:e.target.value})}
                className="rounded-xl border p-3 text-slate-900 md:col-span-2" />

              <textarea required maxLength={5000} placeholder="টিউশনির বিস্তারিত বিবরণ..."
                value={form.description} onChange={(e) => setForm({...form, description:e.target.value})}
                className="min-h-28 rounded-xl border p-3 text-slate-900 md:col-span-2" />

              <button disabled={saving}
                className="rounded-xl bg-emerald-700 p-3 font-bold text-white hover:bg-emerald-800 disabled:opacity-50 md:col-span-2">
                {saving ? "প্রকাশ হচ্ছে..." : "টিউশনি প্রকাশ করুন"}
              </button>
            </form>
          </section>
        )}

        <section className="pt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">সাম্প্রতিক টিউশনি</h2>
            <p className="mt-1 text-slate-500">আপনার প্রয়োজন অনুযায়ী টিউশনি খুঁজে নিন।</p>
          </div>

          <div className="mb-7 grid gap-3 md:grid-cols-2">
            <div className="relative md:col-span-2">
              <Search className="absolute left-4 top-3.5 text-slate-400" size={19} />
              <input value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="বিষয়, ক্লাস বা লোকেশন দিয়ে খুঁজুন..."
                className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-emerald-500" />
            </div>

            <input value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}
              placeholder="বিষয় দিয়ে ফিল্টার"
              className="rounded-xl border bg-white p-3 text-slate-900" />

            <input value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="লোকেশন দিয়ে ফিল্টার"
              className="rounded-xl border bg-white p-3 text-slate-900" />

            <input type="number" min="0" value={maxFee} onChange={(e) => setMaxFee(e.target.value)}
              placeholder="সর্বোচ্চ মাসিক বেতন (৳)"
              className="rounded-xl border bg-white p-3 text-slate-900 md:col-span-2" />
          </div>

          {loading ? (
            <div className="py-16 text-center text-slate-500">টিউশনি লোড হচ্ছে...</div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-white py-16 text-center">
              <GraduationCap className="mx-auto mb-3 text-slate-300" size={42} />
              <h3 className="font-bold text-slate-700">কোনো টিউশনি পাওয়া যায়নি</h3>
              <p className="mt-1 text-sm text-slate-500">অন্যভাবে সার্চ করুন অথবা নতুন পোস্ট দিন।</p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filtered.map((item) => (
                <article key={item.id} className="rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                      {item.medium}
                    </span>
                    {userId === item.tutorId && (
                      <span className="text-xs font-semibold text-blue-600">আপনার পোস্ট</span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 font-medium text-emerald-700">{item.subject} · {item.classLevel}</p>

                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><MapPin size={15}/>{item.location}{item.area ? `, ${item.area}` : ""}</span>
                    {item.schedule && <span className="flex items-center gap-1"><Clock size={15}/>{item.schedule}</span>}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-lg font-bold text-slate-900">
                    <Wallet className="text-emerald-600" size={20}/>
                    ৳{item.monthlyFee.toLocaleString("en-US")} / মাস
                  </div>

                  <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-600">{item.description}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t pt-4">
                    <a href={`tel:${item.phone}`}
                      className="flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800">
                      <Phone size={15}/> যোগাযোগ করুন
                    </a>

                    {userId === item.tutorId && (
                      <>
                        <button onClick={() => updateListing(item.id, false)}
                          className="flex items-center gap-1 rounded-lg border px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
                          <Eye size={15}/> বন্ধ করুন
                        </button>
                        <button onClick={() => deleteListing(item.id)}
                          className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                          <Trash2 size={15}/> ডিলিট
                        </button>
                      </>
                    )}
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    Tutor: {item.tutor?.name || "GUB MATE সদস্য"} · {new Date(item.createdAt).toLocaleDateString("bn-BD")}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="mt-12 text-center">
          <Link href="/dashboard" className="text-sm font-semibold text-emerald-700 hover:underline">
            ← ড্যাশবোর্ডে ফিরে যান
          </Link>
        </div>
      </div>
    </main>
  );
}