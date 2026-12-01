"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Users,
  GraduationCap,
  UserRound,
  RefreshCw,
} from "lucide-react";

type Student = {
  id: string;
  name: string;
  image: string | null;
  studentId: string | null;
  department: string | null;
  batch: string | null;
  bio: string | null;
};

const departments = [
  "সব বিভাগ",
  "CSE",
  "EEE",
  "Textile",
  "BBA",
  "English",
  "Law",
  "Sociology",
  "Journalism",
];

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("সব বিভাগ");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadStudents() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        if (query.trim()) params.set("q", query.trim());
        if (department !== "সব বিভাগ") {
          params.set("department", department);
        }

        const response = await fetch(`/api/students?${params.toString()}`);

        if (response.status === 401) {
          window.location.href = "/login";
          return;
        }

        if (!response.ok) {
          throw new Error("শিক্ষার্থীদের তথ্য লোড করা যায়নি।");
        }

        const data = await response.json();

        if (active) {
          setStudents(data.students ?? []);
        }
      } catch {
        if (active) {
          setError("তথ্য লোড করা যায়নি। আবার চেষ্টা করুন।");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    const timer = setTimeout(loadStudents, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, department]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <Users size={28} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            শিক্ষার্থী ডিরেক্টরি
          </h1>

          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            GUB-এর শিক্ষার্থীদের খুঁজে নিন এবং ক্যাম্পাস কমিউনিটির সঙ্গে যুক্ত থাকুন।
          </p>
        </div>

        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_240px]">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="নাম, Student ID, Batch দিয়ে খুঁজুন..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
            <Users size={17} />
            {loading ? "তথ্য লোড হচ্ছে..." : `${students.length} জন শিক্ষার্থী পাওয়া গেছে`}
          </div>
        </section>

        {loading ? (
          <div className="flex min-h-48 items-center justify-center gap-3 text-slate-500">
            <RefreshCw className="animate-spin" size={22} />
            শিক্ষার্থীদের তথ্য লোড হচ্ছে...
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
            {error}
          </div>
        ) : students.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Users className="mx-auto mb-4 text-slate-300" size={42} />
            <h2 className="text-lg font-semibold text-slate-800">
              কোনো শিক্ষার্থী পাওয়া যায়নি
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              অন্য নাম বা Department দিয়ে খুঁজে দেখুন।
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {students.map((student) => (
              <article
                key={student.id}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  {student.image ? (
                    <img
                      src={student.image}
                      alt={student.name}
                      className="h-14 w-14 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                      <UserRound size={27} />
                    </div>
                  )}

                  <div className="min-w-0">
                    <h2 className="truncate font-bold text-slate-900">
                      {student.name}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {student.studentId || "Student ID দেওয়া হয়নি"}
                    </p>
                  </div>
                </div>

                <div className="my-5 space-y-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <GraduationCap size={17} className="text-blue-600" />
                    {student.department || "বিভাগ উল্লেখ নেই"}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users size={17} className="text-blue-600" />
                    {student.batch || "Batch উল্লেখ নেই"}
                  </div>
                </div>

                <p className="mb-4 line-clamp-2 min-h-10 text-sm leading-6 text-slate-500">
                  {student.bio || "শিক্ষার্থী এখনো Bio যোগ করেননি।"}
                </p>

                <Link
                  href={`/students/${student.id}`}
                  className="block rounded-xl bg-blue-50 py-2.5 text-center text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                >
                  প্রোফাইল দেখুন
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

