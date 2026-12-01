"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  GraduationCap,
  UserRound,
  CalendarDays,
  Hash,
  RefreshCw,
  Users,
} from "lucide-react";

type Student = {
  id: string;
  name: string;
  image: string | null;
  studentId: string | null;
  department: string | null;
  batch: string | null;
  bio: string | null;
  createdAt: string;
};

export default function StudentDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const response = await fetch(`/api/students/${params.id}`);

        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("শিক্ষার্থীর প্রোফাইল পাওয়া যায়নি।");
        }

        const data = await response.json();

        if (active) setStudent(data.student);
      } catch {
        if (active) setError("প্রোফাইল লোড করা যায়নি। আবার চেষ্টা করুন।");
      } finally {
        if (active) setLoading(false);
      }
    }

    if (params.id) loadProfile();

    return () => {
      active = false;
    };
  }, [params.id, router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center gap-3 bg-slate-50 text-slate-500">
        <RefreshCw size={22} className="animate-spin" />
        প্রোফাইল লোড হচ্ছে...
      </main>
    );
  }

  if (error || !student) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <UserRound size={45} className="mb-4 text-slate-300" />
        <h1 className="text-xl font-bold text-slate-800">
          {error || "শিক্ষার্থী পাওয়া যায়নি।"}
        </h1>
        <Link
          href="/students"
          className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
        >
          ডিরেক্টরিতে ফিরে যান
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/students"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          শিক্ষার্থী ডিরেক্টরিতে ফিরে যান
        </Link>

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="h-36 bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-600 sm:h-48" />

          <div className="px-5 pb-8 sm:px-9">
            <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end">
              {student.image ? (
                <img
                  src={student.image}
                  alt={student.name}
                  className="h-28 w-28 rounded-3xl border-4 border-white bg-white object-cover shadow-md sm:h-32 sm:w-32"
                />
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-white bg-blue-100 text-blue-700 shadow-md sm:h-32 sm:w-32">
                  <UserRound size={52} />
                </div>
              )}

              <div className="pb-1">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  {student.name}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Green University of Bangladesh
                </p>
              </div>
            </div>

            <div className="mt-9">
              <h2 className="text-lg font-bold text-slate-900">
                শিক্ষার্থীর পরিচিতি
              </h2>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                {student.bio || "এই শিক্ষার্থী এখনো নিজের পরিচিতি যোগ করেননি।"}
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                  <Hash size={21} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Student ID</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {student.studentId || "উল্লেখ নেই"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
                  <GraduationCap size={21} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Department</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {student.department || "উল্লেখ নেই"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
                  <Users size={21} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Batch</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {student.batch || "উল্লেখ নেই"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                  <CalendarDays size={21} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">GUB MATE-এ যোগ দিয়েছেন</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {new Date(student.createdAt).toLocaleDateString("bn-BD")}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm leading-6 text-blue-800">
                শিক্ষার্থীদের গোপনীয়তা রক্ষার জন্য Email ও Phone নম্বর এই
                প্রোফাইলে প্রকাশ করা হয় না।
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
