"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Heart, Droplet, MapPin, Phone, Clock, Search,
  PlusCircle, Users, AlertCircle, CheckCircle2, X
} from "lucide-react";

const groups = [
  "A_POSITIVE", "A_NEGATIVE", "B_POSITIVE", "B_NEGATIVE",
  "AB_POSITIVE", "AB_NEGATIVE", "O_POSITIVE", "O_NEGATIVE",
];

const groupLabels: Record<string, string> = {
  A_POSITIVE: "A+", A_NEGATIVE: "A-",
  B_POSITIVE: "B+", B_NEGATIVE: "B-",
  AB_POSITIVE: "AB+", AB_NEGATIVE: "AB-",
  O_POSITIVE: "O+", O_NEGATIVE: "O-",
};

type Donor = {
  id: string;
  bloodGroup: string;
  district: string;
  area?: string | null;
  isAvailable: boolean;
  lastDonated?: string | null;
  user: { name: string; image?: string | null; department?: string | null; batch?: string | null };
};

type BloodRequest = {
  id: string;
  patientName: string;
  bloodGroup: string;
  units: number;
  hospital: string;
  district: string;
  area?: string | null;
  contact: string;
  neededAt: string;
  details?: string | null;
  isUrgent: boolean;
  status: string;
  requester: { name: string };
};

const inputClass = "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100";
const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

export default function BloodDonationPage() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showDonorForm, setShowDonorForm] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [donorForm, setDonorForm] = useState({
    bloodGroup: "A_POSITIVE", phone: "", district: "", area: "",
    isAvailable: true, lastDonated: "",
  });

  const [requestForm, setRequestForm] = useState({
    patientName: "", bloodGroup: "A_POSITIVE", units: "1",
    hospital: "", district: "", area: "", contact: "",
    neededAt: "", details: "", isUrgent: false,
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (bloodGroup) params.set("bloodGroup", bloodGroup);
      if (district.trim()) params.set("district", district.trim());

      const [donorResponse, requestResponse] = await Promise.all([
        fetch(`/api/blood-donors?${params.toString()}`),
        fetch(`/api/blood-requests?${params.toString()}`),
      ]);

      const donorData = await donorResponse.json();
      const requestData = await requestResponse.json();

      if (!donorResponse.ok) throw new Error(donorData.error || "রক্তদাতাদের তথ্য পাওয়া যায়নি।");
      if (!requestResponse.ok) throw new Error(requestData.error || "রক্তের Request পাওয়া যায়নি।");

      setDonors(donorData.donors || []);
      setRequests(requestData.requests || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "তথ্য লোড করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, [bloodGroup, district]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function submitDonorProfile(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/blood-donors/me", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...donorForm,
          lastDonated: donorForm.lastDonated || null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Donor Profile সংরক্ষণ করা যায়নি।");

      setMessage("আপনার Donor Profile সফলভাবে সংরক্ষিত হয়েছে।");
      setShowDonorForm(false);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setSaving(false);
    }
  }

  async function submitBloodRequest(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/blood-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...requestForm,
          units: Number(requestForm.units),
          neededAt: new Date(requestForm.neededAt).toISOString(),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Blood Request পোস্ট করা যায়নি।");

      setMessage("আপনার Blood Request সফলভাবে পোস্ট হয়েছে।");
      setShowRequestForm(false);
      setRequestForm({
        patientName: "", bloodGroup: "A_POSITIVE", units: "1",
        hospital: "", district: "", area: "", contact: "",
        neededAt: "", details: "", isUrgent: false,
      });
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setSaving(false);
    }
  }

  async function updateRequest(id: string, status: string) {
    setError("");
    setMessage("");
    try {
      const response = await fetch(`/api/blood-requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Status আপডেট করা যায়নি।");
      setMessage("Blood Request Status আপডেট হয়েছে।");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-rose-600 to-pink-600 p-7 text-white shadow-xl sm:p-10">
          <div className="relative z-10 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
              <Heart size={16} /> মানবতার পাশে GUB MATE
            </span>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              এক ব্যাগ রক্ত, বাঁচাতে পারে একটি জীবন
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/90 sm:text-base">
              রক্তদাতা খুঁজুন, রক্তের প্রয়োজনীয়তা জানান এবং বিশ্ববিদ্যালয়ের
              শিক্ষার্থীদের সঙ্গে মানবিক বন্ধনে যুক্ত হোন।
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => setShowDonorForm(true)} className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-red-700 transition hover:bg-red-50">
                <span className="inline-flex items-center gap-2"><Heart size={17} /> রক্তদাতা হোন</span>
              </button>
              <button onClick={() => setShowRequestForm(true)} className="rounded-xl border border-white/50 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20">
                <span className="inline-flex items-center gap-2"><PlusCircle size={17} /> রক্তের Request দিন</span>
              </button>
            </div>
          </div>
          <Droplet className="absolute -bottom-12 -right-5 h-64 w-64 text-white/10" />
        </section>

        {message && <div className="mt-5 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"><CheckCircle2 size={18} />{message}</div>}
        {error && <div className="mt-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"><AlertCircle size={18} />{error}</div>}

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <Users className="mb-3 text-red-600" size={25} />
            <p className="text-2xl font-extrabold text-gray-900">{donors.length}</p>
            <p className="mt-1 text-sm text-gray-500">প্রদর্শিত রক্তদাতা</p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <Droplet className="mb-3 text-red-600" size={25} />
            <p className="text-2xl font-extrabold text-gray-900">{requests.length}</p>
            <p className="mt-1 text-sm text-gray-500">চলমান Blood Request</p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <Heart className="mb-3 text-red-600" size={25} />
            <p className="text-2xl font-extrabold text-gray-900">একসাথে</p>
            <p className="mt-1 text-sm text-gray-500">জীবন বাঁচানোর উদ্যোগ</p>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900">রক্তদাতা খুঁজুন</h2>
              <p className="mt-1 text-sm text-gray-500">আপনার প্রয়োজনীয় Blood Group অনুযায়ী খুঁজুন।</p>
            </div>
            <button onClick={() => setShowDonorForm(true)} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700">
              + Donor Profile
            </button>
          </div>

          <div className="mb-5 grid gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:grid-cols-2">
            <label>
              <span className={labelClass}>Blood Group</span>
              <select className={inputClass} value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
                <option value="">সব Blood Group</option>
                {groups.map((g) => <option key={g} value={g}>{groupLabels[g]}</option>)}
              </select>
            </label>
            <label>
              <span className={labelClass}>জেলা</span>
              <div className="relative">
                <Search className="absolute left-3 top-3.5 text-gray-400" size={17} />
                <input className={`${inputClass} pl-10`} placeholder="জেলার নাম লিখুন" value={district} onChange={(e) => setDistrict(e.target.value)} />
              </div>
            </label>
          </div>

          {loading ? <p className="py-10 text-center text-gray-500">তথ্য লোড হচ্ছে...</p> :
            donors.length === 0 ? <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-12 text-center text-gray-500">এই Filter-এ কোনো রক্তদাতা পাওয়া যায়নি।</div> :
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {donors.map((donor) => (
                <article key={donor.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600"><Heart size={23} /></div>
                      <div>
                        <h3 className="font-bold text-gray-900">{donor.user.name}</h3>
                        <p className="text-xs text-gray-500">{donor.user.department || "GUB Student"} {donor.user.batch ? `• ${donor.user.batch}` : ""}</p>
                      </div>
                    </div>
                    <span className="rounded-lg bg-red-50 px-3 py-2 text-lg font-extrabold text-red-600">{groupLabels[donor.bloodGroup] || donor.bloodGroup}</span>
                  </div>
                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    <p className="flex items-center gap-2"><MapPin size={16} />{donor.area ? `${donor.area}, ` : ""}{donor.district}</p>
                    <p className="flex items-center gap-2"><CheckCircle2 size={16} />{donor.isAvailable ? "রক্তদানে আগ্রহী" : "বর্তমানে অনুপলব্ধ"}</p>
                    {donor.lastDonated && <p className="flex items-center gap-2"><Clock size={16} />সর্বশেষ দান: {new Date(donor.lastDonated).toLocaleDateString("bn-BD")}</p>}
                  </div>
                </article>
              ))}
            </div>
          }
        </section>

        <section className="mt-12">
          <div className="mb-5">
            <h2 className="text-2xl font-extrabold text-gray-900">রক্তের প্রয়োজনীয় Request</h2>
            <p className="mt-1 text-sm text-gray-500">যেসব রোগীর জরুরি রক্ত প্রয়োজন, তাদের Request দেখুন।</p>
          </div>
          {requests.length === 0 ? <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-12 text-center text-gray-500">এখনো কোনো Blood Request নেই।</div> :
            <div className="grid gap-4 lg:grid-cols-2">
              {requests.map((item) => (
                <article key={item.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{item.patientName}</h3>
                      <p className="mt-1 text-sm text-gray-500">Request করেছেন {item.requester.name}</p>
                    </div>
                    <div className="flex gap-2">
                      {item.isUrgent && <span className="rounded-lg bg-red-100 px-3 py-1.5 text-xs font-bold text-red-700">জরুরি</span>}
                      <span className="rounded-lg bg-red-50 px-3 py-1.5 font-extrabold text-red-600">{groupLabels[item.bloodGroup] || item.bloodGroup}</span>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-2 text-sm text-gray-600 sm:grid-cols-2">
                    <p className="flex items-center gap-2"><Droplet size={16} />{item.units} ব্যাগ</p>
                    <p className="flex items-center gap-2"><MapPin size={16} />{item.area ? `${item.area}, ` : ""}{item.district}</p>
                    <p className="flex items-center gap-2"><Heart size={16} />{item.hospital}</p>
                    <p className="flex items-center gap-2"><Clock size={16} />{new Date(item.neededAt).toLocaleString("bn-BD")}</p>
                    <p className="flex items-center gap-2"><Phone size={16} />{item.contact}</p>
                  </div>
                  {item.details && <p className="mt-3 rounded-xl bg-gray-50 p-3 text-sm text-gray-600">{item.details}</p>}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={`tel:${item.contact}`} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700">যোগাযোগ করুন</a>
                    <button onClick={() => updateRequest(item.id, "FULFILLED")} className="rounded-xl border border-green-200 px-4 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50">Request পূরণ হয়েছে</button>
                    <button onClick={() => updateRequest(item.id, "CANCELLED")} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50">বন্ধ করুন</button>
                  </div>
                </article>
              ))}
            </div>
          }
        </section>
      </div>

      {showDonorForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <form onSubmit={submitDonorProfile} className="my-8 w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-gray-900">Donor Profile তৈরি করুন</h2>
              <button type="button" onClick={() => setShowDonorForm(false)}><X /></button>
            </div>
            <div className="space-y-4">
              <label className="block"><span className={labelClass}>Blood Group *</span><select required className={inputClass} value={donorForm.bloodGroup} onChange={(e) => setDonorForm({...donorForm, bloodGroup: e.target.value})}>{groups.map(g => <option key={g} value={g}>{groupLabels[g]}</option>)}</select></label>
              <label className="block"><span className={labelClass}>মোবাইল নম্বর *</span><input required className={inputClass} value={donorForm.phone} onChange={(e) => setDonorForm({...donorForm, phone: e.target.value})} placeholder="01XXXXXXXXX" /></label>
              <label className="block"><span className={labelClass}>জেলা *</span><input required className={inputClass} value={donorForm.district} onChange={(e) => setDonorForm({...donorForm, district: e.target.value})} placeholder="যেমন: ঢাকা" /></label>
              <label className="block"><span className={labelClass}>এলাকা</span><input className={inputClass} value={donorForm.area} onChange={(e) => setDonorForm({...donorForm, area: e.target.value})} /></label>
              <label className="block"><span className={labelClass}>সর্বশেষ রক্তদানের তারিখ</span><input type="date" className={inputClass} value={donorForm.lastDonated} onChange={(e) => setDonorForm({...donorForm, lastDonated: e.target.value})} /></label>
              <label className="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" checked={donorForm.isAvailable} onChange={(e) => setDonorForm({...donorForm, isAvailable: e.target.checked})} />আমি বর্তমানে রক্ত দিতে আগ্রহী</label>
            </div>
            <button disabled={saving} className="mt-6 w-full rounded-xl bg-red-600 py-3 font-bold text-white disabled:opacity-50">{saving ? "সংরক্ষণ হচ্ছে..." : "Donor Profile সংরক্ষণ করুন"}</button>
          </form>
        </div>
      )}

      {showRequestForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <form onSubmit={submitBloodRequest} className="my-8 w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-gray-900">রক্তের Request পোস্ট করুন</h2>
              <button type="button" onClick={() => setShowRequestForm(false)}><X /></button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className={labelClass}>রোগীর নাম *</span><input required className={inputClass} value={requestForm.patientName} onChange={(e) => setRequestForm({...requestForm, patientName: e.target.value})} /></label>
              <label><span className={labelClass}>Blood Group *</span><select className={inputClass} value={requestForm.bloodGroup} onChange={(e) => setRequestForm({...requestForm, bloodGroup: e.target.value})}>{groups.map(g => <option key={g} value={g}>{groupLabels[g]}</option>)}</select></label>
              <label><span className={labelClass}>কত ব্যাগ *</span><input required type="number" min="1" max="10" className={inputClass} value={requestForm.units} onChange={(e) => setRequestForm({...requestForm, units: e.target.value})} /></label>
              <label><span className={labelClass}>হাসপাতাল *</span><input required className={inputClass} value={requestForm.hospital} onChange={(e) => setRequestForm({...requestForm, hospital: e.target.value})} /></label>
              <label><span className={labelClass}>জেলা *</span><input required className={inputClass} value={requestForm.district} onChange={(e) => setRequestForm({...requestForm, district: e.target.value})} /></label>
              <label><span className={labelClass}>এলাকা</span><input className={inputClass} value={requestForm.area} onChange={(e) => setRequestForm({...requestForm, area: e.target.value})} /></label>
              <label><span className={labelClass}>যোগাযোগ নম্বর *</span><input required className={inputClass} value={requestForm.contact} onChange={(e) => setRequestForm({...requestForm, contact: e.target.value})} /></label>
              <label><span className={labelClass}>কখন রক্ত প্রয়োজন *</span><input required type="datetime-local" min={new Date().toISOString().slice(0,16)} className={inputClass} value={requestForm.neededAt} onChange={(e) => setRequestForm({...requestForm, neededAt: e.target.value})} /></label>
              <label className="flex items-center gap-2 text-sm text-gray-700 sm:col-span-2"><input type="checkbox" checked={requestForm.isUrgent} onChange={(e) => setRequestForm({...requestForm, isUrgent: e.target.checked})} />এটি জরুরি Request</label>
              <label className="sm:col-span-2"><span className={labelClass}>অতিরিক্ত তথ্য</span><textarea rows={3} className={inputClass} value={requestForm.details} onChange={(e) => setRequestForm({...requestForm, details: e.target.value})} /></label>
            </div>
            <button disabled={saving} className="mt-6 w-full rounded-xl bg-red-600 py-3 font-bold text-white disabled:opacity-50">{saving ? "পোস্ট হচ্ছে..." : "Blood Request পোস্ট করুন"}</button>
          </form>
        </div>
      )}
    </main>
  );
}