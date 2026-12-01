"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BriefcaseBusiness, Search, MapPin, CalendarDays, Plus,
  X, ExternalLink, Trash2, Eye, GraduationCap, Building2
} from "lucide-react";

type Listing = {
  id: string;
  title: string;
  company: string;
  description: string;
  type: string;
  employmentType: string;
  location: string;
  salary: string | null;
  applicationUrl: string | null;
  contactEmail: string | null;
  deadline: string | null;
  userId: string;
  createdAt: string;
  user: { id: string; name: string; image: string | null; department: string | null };
};

const emptyForm = {
  title: "", company: "", description: "", type: "JOB",
  employmentType: "Full-time", location: "", salary: "",
  applicationUrl: "", contactEmail: "", deadline: "",
};

export default function JobsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState("");
  const [form, setForm] = useState(emptyForm);

  async function loadListings() {
    setLoading(true);
    try {
      const response = await fetch("/api/jobs");
      const data = await response.json();
      if (response.ok) setListings(data.listings || []);
      else setMessage(data.message || "পোস্ট লোড করা যায়নি।");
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

  const filtered = useMemo(() => listings.filter((item) => {
    const matchesType = filter === "ALL" || item.type === filter;
    const q = search.toLowerCase();
    const matchesSearch = !q || [item.title, item.company, item.description, item.location]
      .some((value) => value.toLowerCase().includes(q));
    return matchesType && matchesSearch;
  }), [listings, filter, search]);

  async function createListing(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          salary: form.salary || null,
          applicationUrl: form.applicationUrl || null,
          contactEmail: form.contactEmail || null,
          deadline: form.deadline || null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "পোস্ট তৈরি করা যায়নি।");
      setForm(emptyForm);
      setShowForm(false);
      setMessage("সফলভাবে পোস্ট প্রকাশ হয়েছে!");
      await loadListings();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "সমস্যা হয়েছে।");
    } finally {
      setSaving(false);
    }
  }

  async function updateListing(id: string, changes: { isActive?: boolean }) {
    try {
      const response = await fetch(`/api/jobs/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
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
    if (!window.confirm("আপনি কি পোস্টটি ডিলিট করতে চান?")) return;
    try {
      const response = await fetch(`/api/jobs/${id}`, { method: "DELETE" });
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
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-800 px-4 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-2 text-blue-200">
            <BriefcaseBusiness size={20} />
            <span className="text-sm font-semibold">GUB MATE CAREER</span>
          </div>
          <h1 className="text-3xl font-bold md:text-5xl">চাকরি ও ইন্টার্নশিপ</h1>
          <p className="mt-4 max-w-2xl text-blue-100">
            ক্যারিয়ারের পরবর্তী ধাপ শুরু হোক GUB MATE-এর সঙ্গে।
            সুযোগ খুঁজুন, নিজের সুযোগ শেয়ার করুন।
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => setShowForm(true)}
              className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-blue-900 hover:bg-blue-50">
              <Plus size={19} /> নতুন পোস্ট
            </button>
            <a href="#opportunities"
              className="rounded-xl border border-white/40 px-5 py-3 font-semibold hover:bg-white/10">
              সুযোগ দেখুন
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <div className="-mt-7 grid grid-cols-2 gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-md">
            <BriefcaseBusiness className="mb-2 text-blue-600" />
            <p className="text-2xl font-bold text-slate-900">{listings.filter(x => x.type === "JOB").length}</p>
            <p className="text-sm text-slate-500">চাকরির সুযোগ</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-md">
            <GraduationCap className="mb-2 text-indigo-600" />
            <p className="text-2xl font-bold text-slate-900">{listings.filter(x => x.type === "INTERNSHIP").length}</p>
            <p className="text-sm text-slate-500">ইন্টার্নশিপ</p>
          </div>
          <div className="col-span-2 rounded-2xl bg-white p-5 shadow-md md:col-span-1">
            <Building2 className="mb-2 text-emerald-600" />
            <p className="text-2xl font-bold text-slate-900">{new Set(listings.map(x => x.company)).size}</p>
            <p className="text-sm text-slate-500">প্রতিষ্ঠান</p>
          </div>
        </div>

        {message && (
          <div className="mt-5 flex items-center justify-between rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
            {message}
            <button onClick={() => setMessage("")}><X size={17} /></button>
          </div>
        )}

        {showForm && (
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">নতুন সুযোগ প্রকাশ করুন</h2>
                <p className="mt-1 text-sm text-slate-500">সঠিক তথ্য দিয়ে ফর্মটি পূরণ করুন।</p>
              </div>
              <button onClick={() => setShowForm(false)} className="rounded-lg p-2 hover:bg-slate-100"><X /></button>
            </div>
            <form onSubmit={createListing} className="grid gap-4 md:grid-cols-2">
              <input required maxLength={150} placeholder="পদের নাম" value={form.title} onChange={e => setForm({...form,title:e.target.value})} className="rounded-xl border p-3 text-slate-900" />
              <input required maxLength={120} placeholder="প্রতিষ্ঠানের নাম" value={form.company} onChange={e => setForm({...form,company:e.target.value})} className="rounded-xl border p-3 text-slate-900" />
              <select value={form.type} onChange={e => setForm({...form,type:e.target.value})} className="rounded-xl border p-3 text-slate-900">
                <option value="JOB">চাকরি</option><option value="INTERNSHIP">ইন্টার্নশিপ</option>
              </select>
              <select value={form.employmentType} onChange={e => setForm({...form,employmentType:e.target.value})} className="rounded-xl border p-3 text-slate-900">
                <option>Full-time</option><option>Part-time</option><option>Remote</option><option>Hybrid</option><option>On-site</option><option>Contract</option>
              </select>
              <input required maxLength={150} placeholder="কাজের স্থান" value={form.location} onChange={e => setForm({...form,location:e.target.value})} className="rounded-xl border p-3 text-slate-900" />
              <input placeholder="বেতন / ভাতা (ঐচ্ছিক)" value={form.salary} onChange={e => setForm({...form,salary:e.target.value})} className="rounded-xl border p-3 text-slate-900" />
              <input type="url" placeholder="আবেদনের লিংক (ঐচ্ছিক)" value={form.applicationUrl} onChange={e => setForm({...form,applicationUrl:e.target.value})} className="rounded-xl border p-3 text-slate-900" />
              <input type="email" placeholder="যোগাযোগের ইমেইল (ঐচ্ছিক)" value={form.contactEmail} onChange={e => setForm({...form,contactEmail:e.target.value})} className="rounded-xl border p-3 text-slate-900" />
              <label className="text-sm text-slate-600">আবেদনের শেষ তারিখ (ঐচ্ছিক)
                <input type="date" value={form.deadline} onChange={e => setForm({...form,deadline:e.target.value})} className="mt-1 w-full rounded-xl border p-3 text-slate-900" />
              </label>
              <textarea required maxLength={5000} placeholder="কাজের বিস্তারিত বিবরণ..." value={form.description} onChange={e => setForm({...form,description:e.target.value})} className="min-h-28 rounded-xl border p-3 text-slate-900 md:col-span-2" />
              <button disabled={saving} className="rounded-xl bg-blue-700 p-3 font-bold text-white hover:bg-blue-800 disabled:opacity-50 md:col-span-2">
                {saving ? "প্রকাশ হচ্ছে..." : "পোস্ট প্রকাশ করুন"}
              </button>
            </form>
          </section>
        )}

        <section id="opportunities" className="pt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">সুযোগ খুঁজুন</h2>
            <p className="mt-1 text-slate-500">আপনার পছন্দের চাকরি বা ইন্টার্নশিপ বেছে নিন।</p>
          </div>
          <div className="mb-7 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 text-slate-400" size={19} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="পদ, প্রতিষ্ঠান বা লোকেশন দিয়ে খুঁজুন..." className="w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-slate-900 outline-none focus:border-blue-500" />
            </div>
            <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-xl border bg-white px-4 py-3 text-slate-900">
              <option value="ALL">সব সুযোগ</option><option value="JOB">শুধু চাকরি</option><option value="INTERNSHIP">শুধু ইন্টার্নশিপ</option>
            </select>
          </div>

          {loading ? <div className="py-16 text-center text-slate-500">পোস্ট লোড হচ্ছে...</div> :
            filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed bg-white py-16 text-center">
                <BriefcaseBusiness className="mx-auto mb-3 text-slate-300" size={42} />
                <h3 className="font-bold text-slate-700">কোনো সুযোগ পাওয়া যায়নি</h3>
                <p className="mt-1 text-sm text-slate-500">নতুন পোস্ট করুন অথবা অন্যভাবে খুঁজুন।</p>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {filtered.map(item => (
                  <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.type === "INTERNSHIP" ? "bg-indigo-50 text-indigo-700" : "bg-blue-50 text-blue-700"}`}>
                        {item.type === "INTERNSHIP" ? "ইন্টার্নশিপ" : "চাকরি"}
                      </span>
                      {userId === item.userId && <span className="text-xs font-semibold text-emerald-600">আপনার পোস্ট</span>}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-1 font-medium text-slate-600">{item.company}</p>
                    <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><MapPin size={15}/>{item.location}</span>
                      <span className="rounded-md bg-slate-100 px-2 py-1">{item.employmentType}</span>
                    </div>
                    {item.salary && <p className="mt-3 text-sm font-semibold text-emerald-700">বেতন: {item.salary}</p>}
                    <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-600">{item.description}</p>
                    {item.deadline && <p className="mt-4 flex items-center gap-2 text-sm text-orange-700"><CalendarDays size={16}/>শেষ তারিখ: {new Date(item.deadline).toLocaleDateString("bn-BD")}</p>}
                    <div className="mt-5 flex flex-wrap gap-2 border-t pt-4">
                      {item.applicationUrl && <a href={item.applicationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"><ExternalLink size={15}/> আবেদন করুন</a>}
                      {item.contactEmail && <a href={`mailto:${item.contactEmail}`} className="rounded-lg border px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">ইমেইল করুন</a>}
                      {userId === item.userId && <>
                        <button onClick={() => updateListing(item.id,{isActive:false})} className="flex items-center gap-1 rounded-lg border px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"><Eye size={15}/> বন্ধ করুন</button>
                        <button onClick={() => deleteListing(item.id)} className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"><Trash2 size={15}/> ডিলিট</button>
                      </>}
                    </div>
                    <p className="mt-4 text-xs text-slate-400">প্রকাশক: {item.user?.name || "GUB MATE সদস্য"} · {new Date(item.createdAt).toLocaleDateString("bn-BD")}</p>
                  </article>
                ))}
              </div>
            )}
        </section>
        <div className="mt-12 text-center">
          <Link href="/dashboard" className="text-sm font-semibold text-blue-700 hover:underline">← ড্যাশবোর্ডে ফিরে যান</Link>
        </div>
      </div>
    </main>
  );
}