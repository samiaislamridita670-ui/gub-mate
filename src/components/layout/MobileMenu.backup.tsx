"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const menuItems = [
  { label: "হোম", href: "/" },
  { label: "ঘুরে দেখুন", href: "#features" },
  { label: "সংবাদ ও অনুষ্ঠান", href: "#news-events" },
  { label: "আমাদের ক্যাম্পাস", href: "#campus" },
  { label: "যেভাবে কাজ করে", href: "#how-it-works" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative sm:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition hover:bg-slate-100"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute right-0 top-14 z-50 w-72 rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl"
        >
          <nav className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-3 border-t border-slate-100 pt-3">
            <Link
              href="#join"
              onClick={() => setIsOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              লগইন
            </Link>

            <Link
              href="#join"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              কমিউনিটিতে যোগ দিন
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
