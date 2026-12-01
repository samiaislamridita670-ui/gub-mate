"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Search, Plus, ShoppingBag, MapPin, Phone, X,
  Trash2, CheckCircle2, Loader2, Package, AlertCircle,
} from "lucide-react";

type Product = {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  category: string;
  price: number;
  condition: string;
  location: string;
  contact: string;
  image: string | null;
  isAvailable: boolean;
  createdAt: string;
  seller: {
    id: string;
    name: string;
    image: string | null;
    department: string | null;
  };
};

const categories = [
  "বই ও খাতা",
  "ইলেকট্রনিকস",
  "মোবাইল",
  "ল্যাপটপ",
  "কম্পিউটার এক্সেসরিজ",
  "পোশাক",
  "ফার্নিচার",
  "অন্যান্য",
];

const initialForm = {
  title: "",
  description: "",
  category: "",
  price: "",
  condition: "USED",
  location: "",
  contact: "",
  image: "",
};

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (category !== "ALL") params.set("category", category);

      const response = await fetch(`/api/marketplace?${params.toString()}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "পণ্য লোড করা যায়নি।");
      setProducts(data.listings || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    const timer = setTimeout(() => void loadProducts(), 300);
    return () => clearTimeout(timer);
  }, [loadProducts]);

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
      const response = await fetch("/api/marketplace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          image: form.image.trim() || null,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "পণ্য পোস্ট করা যায়নি।");

      setForm(initialForm);
      setShowForm(false);
      setMessage("আপনার পণ্য সফলভাবে পোস্ট হয়েছে!");
      await loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    } finally {
      setSubmitting(false);
    }
  }

  async function updateAvailability(id: string, isAvailable: boolean) {
    try {
      const response = await fetch(`/api/marketplace/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "আপডেট করা যায়নি।");
      setMessage("পণ্যের স্ট্যাটাস আপডেট হয়েছে।");
      await loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    }
  }

  async function deleteProduct(id: string) {
    if (!window.confirm("আপনি কি নিশ্চিতভাবে পণ্যটি ডিলিট করতে চান?")) return;

    try {
      const response = await fetch(`/api/marketplace/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "ডিলিট করা যায়নি।");
      setMessage("পণ্য ডিলিট হয়েছে।");
      await loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "সমস্যা হয়েছে।");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <section className="bg-gradient-to-br from-indigo-950 via-blue-900 to-blue-700 px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <ShoppingBag size={17} /> GUB MATE Marketplace
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            ক্যাম্পাসের কেনাবেচা,
            <br />
            এখন এক জায়গায়।
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            বই, ল্যাপটপ, মোবাইলসহ প্রয়োজনীয় জিনিসপত্র কিনুন ও বিক্রি করুন।
            GUB শিক্ষার্থীদের নিজস্ব মার্কেটপ্লেস।
          </p>
          <button
            onClick={() => {
              setError("");
              setShowForm(true);
            }}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-blue-900 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            <Plus size={19} /> পণ্য বিক্রি করুন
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

        <section className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="পণ্যের নাম দিয়ে সার্চ করুন..."
              className={`${inputClass} pl-11`}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["ALL", ...categories].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  category === item
                    ? "bg-blue-700 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-blue-50"
                }`}
              >
                {item === "ALL" ? "সব পণ্য" : item}
              </button>
            ))}
          </div>
        </section>

        <div className="mb-5 mt-8 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">সাম্প্রতিক পণ্য</h2>
          <span className="text-sm text-slate-500">{products.length} টি পণ্য</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20 text-blue-700">
            <Loader2 className="animate-spin" size={32} />
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Package className="mx-auto mb-4 text-slate-300" size={48} />
            <h3 className="text-lg font-bold text-slate-700">কোনো পণ্য পাওয়া যায়নি</h3>
            <p className="mt-2 text-sm text-slate-500">প্রথম পণ্যটি আপনিই পোস্ট করতে পারেন।</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
                  {product.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
                  ) : (
                    <ShoppingBag size={55} className="text-blue-200" />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-700 shadow">
                    {product.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-bold text-slate-900">{product.title}</h3>
                    <p className="whitespace-nowrap text-lg font-extrabold text-blue-700">
                      ৳{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                    {product.description}
                  </p>

                  <div className="mt-4 space-y-2 text-sm text-slate-500">
                    <p>অবস্থা: {product.condition === "NEW" ? "নতুন" : "ব্যবহৃত"}</p>
                    <p className="flex items-center gap-2"><MapPin size={16} />{product.location}</p>
                  </div>

                  <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                      {product.seller.name?.charAt(0) || "S"}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">{product.seller.name}</p>
                      <p className="text-xs text-slate-500">{product.seller.department || "GUB Student"}</p>
                    </div>
                    {product.sellerId === userId && (
                      <div className="flex gap-1">
                        <button
                          title="Sold / Available"
                          onClick={() => void updateAvailability(product.id, false)}
                          className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                        >
                          <CheckCircle2 size={19} />
                        </button>
                        <button
                          title="Delete"
                          onClick={() => void deleteProduct(product.id)}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={19} />
                        </button>
                      </div>
                    )}
                  </div>

                  <a
                    href={`tel:${product.contact.replace(/[^\d+]/g, "")}`}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                  >
                    <Phone size={16} /> বিক্রেতার সাথে যোগাযোগ
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">নতুন পণ্য পোস্ট</h2>
                <p className="mt-1 text-sm text-slate-500">পণ্যের সঠিক তথ্য দিন।</p>
              </div>
              <button onClick={() => setShowForm(false)} className="rounded-full bg-slate-100 p-2 text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input required maxLength={120} placeholder="পণ্যের নাম"
                className={inputClass} value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })} />

              <select required className={inputClass} value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="">ক্যাটাগরি নির্বাচন করুন</option>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>

              <textarea required maxLength={3000} rows={3} placeholder="পণ্যের বিস্তারিত বিবরণ"
                className={inputClass} value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })} />

              <div className="grid grid-cols-2 gap-3">
                <input required type="number" min="0" step="1" placeholder="দাম (৳)"
                  className={inputClass} value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })} />

                <select className={inputClass} value={form.condition}
                  onChange={(e) => setForm({ ...form, condition: e.target.value })}>
                  <option value="NEW">নতুন</option>
                  <option value="USED">ব্যবহৃত</option>
                </select>
              </div>

              <input required maxLength={150} placeholder="আপনার অবস্থান"
                className={inputClass} value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })} />

              <input required maxLength={40} placeholder="যোগাযোগের ফোন নম্বর"
                className={inputClass} value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })} />

              <input type="url" placeholder="পণ্যের ছবির URL (ঐচ্ছিক)"
                className={inputClass} value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })} />

              <button disabled={submitting} type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-3.5 font-bold text-white hover:bg-blue-800 disabled:opacity-60">
                {submitting ? <Loader2 className="animate-spin" size={19} /> : <Plus size={19} />}
                {submitting ? "পোস্ট হচ্ছে..." : "পণ্য প্রকাশ করুন"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}