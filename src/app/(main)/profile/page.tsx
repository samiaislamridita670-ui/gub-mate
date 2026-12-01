"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  GraduationCap,
  UserRound,
  Mail,
  IdCard,
  Building2,
  BookOpen,
  Phone,
  FileText,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type Profile = {
  name: string;
  email: string;
  studentId: string;
  department: string;
  batch: string;
  phone: string;
  bio: string;
};

const initialProfile: Profile = {
  name: "",
  email: "",
  studentId: "",
  department: "",
  batch: "",
  phone: "",
  bio: "",
};

export default function ProfilePage() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const response = await fetch("/api/profile", {
          method: "GET",
          cache: "no-store",
        });

        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "প্রোফাইল লোড করা যায়নি।");
        }

        if (active && result.user) {
          setProfile({
            name: result.user.name ?? "",
            email: result.user.email ?? "",
            studentId: result.user.studentId ?? "",
            department: result.user.department ?? "",
            batch: result.user.batch ?? "",
            phone: result.user.phone ?? "",
            bio: result.user.bio ?? "",
          });
        }
      } catch (error) {
        if (active) {
          setMessage(
            error instanceof Error
              ? error.message
              : "প্রোফাইল লোড করতে সমস্যা হয়েছে।"
          );
          setMessageType("error");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [router]);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId: profile.studentId,
          department: profile.department,
          batch: profile.batch,
          phone: profile.phone,
          bio: profile.bio,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "প্রোফাইল আপডেট করা যায়নি।");
      }

      setMessage(result.message || "প্রোফাইল সফলভাবে আপডেট হয়েছে।");
      setMessageType("success");

      if (result.user) {
        setProfile((previous) => ({
          ...previous,
          studentId: result.user.studentId ?? "",
          department: result.user.department ?? "",
          batch: result.user.batch ?? "",
          phone: result.user.phone ?? "",
          bio: result.user.bio ?? "",
        }));
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।"
      );
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  const labelClass = "text-sm font-semibold text-slate-700";

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="mx-auto animate-spin text-blue-600" size={36} />
          <p className="mt-4 text-sm font-medium text-slate-500">
            প্রোফাইল লোড হচ্ছে...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-12">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <GraduationCap size={23} />
            </div>
            <div>
              <p className="font-extrabold text-slate-900">GUB MATE</p>
              <p className="text-[10px] text-slate-500">Student Community</p>
            </div>
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            <ArrowLeft size={17} />
            ড্যাশবোর্ড
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-12">
        <div className="mb-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
            <UserRound size={14} />
            শিক্ষার্থী অ্যাকাউন্ট
          </span>

          <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            আমার প্রোফাইল
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            তোমার শিক্ষার্থী পরিচিতি ও যোগাযোগের তথ্য আপডেট করো।
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-100 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <UserRound size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">ব্যক্তিগত তথ্য</h2>
                <p className="mt-1 text-xs text-slate-500">
                  তোমার অ্যাকাউন্টের পরিচিতি
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>পূর্ণ নাম</label>
                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={profile.name}
                    readOnly
                    className={`${inputClass} cursor-not-allowed pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>ইমেইল ঠিকানা</label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={profile.email}
                    readOnly
                    className={`${inputClass} cursor-not-allowed pl-11`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-slate-100 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <GraduationCap size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">শিক্ষাগত তথ্য</h2>
                <p className="mt-1 text-xs text-slate-500">
                  বিশ্ববিদ্যালয়ের শিক্ষার্থী পরিচিতি
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="studentId" className={labelClass}>
                  Student ID
                </label>
                <div className="relative">
                  <IdCard
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="studentId"
                    name="studentId"
                    value={profile.studentId}
                    onChange={handleChange}
                    maxLength={50}
                    placeholder="যেমন: 261..."
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="department" className={labelClass}>
                  Department
                </label>
                <div className="relative">
                  <Building2
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    id="department"
                    name="department"
                    value={profile.department}
                    onChange={handleChange}
                    className={`${inputClass} pl-11`}
                  >
                    <option value="">বিভাগ নির্বাচন করো</option>
                    <option value="CSE">Computer Science & Engineering</option>
                    <option value="EEE">Electrical & Electronic Engineering</option>
                    <option value="Textile">Textile Engineering</option>
                    <option value="BBA">Business Administration</option>
                    <option value="English">English</option>
                    <option value="Law">Law</option>
                    <option value="Sociology">Sociology</option>
                    <option value="Journalism">Journalism & Media Communication</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="batch" className={labelClass}>
                  Batch / Semester
                </label>
                <div className="relative">
                  <BookOpen
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="batch"
                    name="batch"
                    value={profile.batch}
                    onChange={handleChange}
                    maxLength={50}
                    placeholder="যেমন: Batch 261, 3rd Semester"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Phone size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">যোগাযোগ ও পরিচিতি</h2>
                <p className="mt-1 text-xs text-slate-500">
                  অন্য শিক্ষার্থীরা তোমার সম্পর্কে জানতে পারবে।
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="phone" className={labelClass}>
                  মোবাইল নম্বর
                </label>
                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={profile.phone}
                    onChange={handleChange}
                    maxLength={20}
                    placeholder="01XXXXXXXXX"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bio" className={labelClass}>
                  নিজের সম্পর্কে
                </label>
                <div className="relative">
                  <FileText
                    size={17}
                    className="absolute left-4 top-4 text-slate-400"
                  />
                  <textarea
                    id="bio"
                    name="bio"
                    value={profile.bio}
                    onChange={handleChange}
                    maxLength={500}
                    rows={4}
                    placeholder="তোমার আগ্রহ, দক্ষতা বা নিজের সম্পর্কে কিছু লেখো..."
                    className={`${inputClass} resize-y pl-11`}
                  />
                </div>
                <p className="mt-1 text-right text-xs text-slate-400">
                  {profile.bio.length}/500
                </p>
              </div>
            </div>
          </div>

          {message && (
            <div
              role="status"
              className={`mx-5 mb-5 flex items-start gap-2 rounded-xl p-4 text-sm sm:mx-7 ${
                messageType === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {messageType === "success" ? (
                <CheckCircle2 size={19} className="shrink-0" />
              ) : (
                <AlertCircle size={19} className="shrink-0" />
              )}
              {message}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <Link
              href="/dashboard"
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              বাতিল
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
              {saving ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
