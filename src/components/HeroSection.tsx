"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Locale } from "@/data/universityData";

export function HeroSection({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const isAr = locale === "ar";

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/${locale}/faculties${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  }

  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden border-b border-line">
      {/* صورة الخلفية مع تظليل خفيف لوضوح النصوص */}
      <img
        src="/image/hero-campus.webp"
        alt={isAr ? "الحرم الجامعي لجامعة بخت الرضا" : "University of Bakht Alruda Campus"}
        className="absolute inset-0 h-full w-full object-cover opacity-100 dark:opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-page via-page/65 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            {isAr ? "جامعة بخت الرضا" : "University of Bakht Alruda"}
          </h1>
          <p className="mt-4 max-w-xl text-base font-medium leading-8 text-muted">
            {isAr
              ? "من معهد التربية 1934 إلى جامعة تخدم السودان"
              : "From the 1934 Institute of Education to a university serving Sudan"}
          </p>

          <form onSubmit={handleSearch} className="mt-8 flex max-w-xl items-center gap-2 rounded-2xl border-2 border-brand bg-page px-4 py-2 shadow-sm">
            <Search className="h-5 w-5 shrink-0 text-brand" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? "ابحث عن كلية أو قسم أو خدمة" : "Search for a faculty, department, or service"}
              className="w-full bg-transparent py-2 text-sm outline-none"
            />
            <button type="submit" className="rounded-xl bg-brand px-4 py-2 text-xs font-bold text-white transition hover:opacity-90">
              {isAr ? "بحث" : "Search"}
            </button>
          </form>
        </div>

        {/* لوح الخلوة السوداني بتصميم متناسق */}
        <div className="flex justify-center md:col-span-5">
          <div className="relative flex h-64 w-52 flex-col items-center justify-center rounded-2xl border-4 border-accent bg-brand text-white shadow-xl">
            {/* مقبض اللوح العلوي مع الفتحة */}
            <div className="absolute -top-7 flex h-7 w-24 items-center justify-center rounded-t-2xl bg-accent">
              <div className="h-2.5 w-2.5 rounded-full bg-page" />
            </div>
            <span className="text-4xl font-extrabold tracking-wide">1934</span>
            <span className="mt-2 h-0.5 w-16 bg-accent/60" />
            <span className="mt-2 text-base font-medium">{isAr ? "الدويم" : "Ad-Duwaym"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
export default HeroSection