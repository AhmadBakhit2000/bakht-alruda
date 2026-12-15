"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { university, type Locale } from "@/data/universityData";

export function HeroSection({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const isAr = locale === "ar";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(`/${locale}/faculties${trimmed ? `?q=${encodeURIComponent(trimmed)}` : ""}`);
  };

  return (
    <section className="relative flex min-h-[50vh] items-center overflow-hidden border-b border-line md:min-h-[78vh]">
      {/* صورة الخلفية مع تظليل خفيف لوضوح النصوص */}
      <img
        src="/image/hero-campus.webp"
        alt={university.name[locale]}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-page via-page/65 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 px-4 py-10 md:grid-cols-12 md:gap-10 md:px-6 md:py-16">
        <div className="md:col-span-7">
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
            {isAr ? "جامعة بخت الرضا" : "University of Bakht Alruda"}
          </h1>

          {/* الشعار اللفظي الرسمي للجامعة */}
          <p className="mt-3 border-s-4 border-gold ps-3 text-lg font-bold text-gold sm:text-xl md:text-2xl">
            {isAr
              ? "«من هنا ينطلق النور... علوماً وفنوناً وعقيدة»"
              : "“From here the light shines forth... in sciences, arts, and faith”"}
          </p>

          <p className="mt-3 max-w-xl text-base font-medium leading-8 text-muted">
            {isAr
              ? "من معهد التربية 1934 إلى جامعة تخدم السودان"
              : "From the 1934 Institute of Education to a university serving Sudan"}
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-6 flex max-w-xl items-center gap-2 rounded-2xl border border-line bg-page p-2 shadow-lg md:mt-8"
          >
            <Search className="ms-2 h-5 w-5 shrink-0 text-brand" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isAr ? "ابحث عن كلية أو قسم أو خدمة" : "Search for a faculty, department or service"
              }
              className="w-full bg-transparent px-2 py-2 text-sm text-ink placeholder:text-muted focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
            >
              {isAr ? "بحث" : "Search"}
            </button>
          </form>
        </div>

        {/* لوح الخلوة - متجاوب مع الهاتف والشاشات الكبيرة */}
        <div className="flex justify-center md:col-span-5 md:justify-end">
          <div className="relative flex w-40 flex-col items-center justify-center rounded-t-full rounded-b-2xl border-4 border-amber-700/80 bg-emerald-900 px-5 py-6 text-center shadow-2xl sm:w-52 md:w-64 md:px-8 md:py-12">
            <div className="mb-3 h-2.5 w-12 rounded-full bg-amber-700/80 md:mb-5 md:h-3 md:w-14" />
            <span className="text-3xl font-black tracking-wider text-gold sm:text-4xl md:text-5xl">
              1934
            </span>
            <span className="mt-1.5 text-sm font-bold text-white/95 md:mt-2 md:text-base">
              {isAr ? "الدويم" : "Ed Dueim"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
