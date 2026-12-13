"use client";
import { useState } from "react";
import Link from "next/link";
import { faculties, Locale } from "@/data/universityData";

export function FacultiesPreview({ locale }: { locale: Locale }) {
  const [cat, setCat] = useState("all");
  const isAr = locale === "ar";
  const tabs = [
    ["all", isAr ? "الكل" : "All"],
    ["science", isAr ? "علمية وزراعية وتقنية" : "Science, Agriculture & Tech"],
    ["medical", isAr ? "طبية وصحية" : "Medical & Health"],
    ["education", isAr ? "تربوية وإنسانية وقانونية" : "Education, Humanities & Law"],
  ];

  return (
    <section id="faculties" className="mx-auto max-w-6xl border-t border-line px-6 py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-extrabold">{isAr ? "الكليات" : "Faculties"}</h2>
        <div className="flex flex-wrap gap-2">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              onClick={() => setCat(id)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                cat === id ? "border-brand bg-brand text-white" : "border-line hover:border-brand"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-x-12 md:grid-cols-2">
        {faculties.map((f) => (
          <article key={f.id} id={f.id} hidden={cat !== "all" && cat !== f.category} className="border-t-2 border-line py-6">
            <Link href={`/${locale}/faculties/${f.id}`} className="group inline-flex items-center gap-2">
              <h3 className="text-xl font-bold text-accent group-hover:underline">{f.name[locale]}</h3>
              <span className="text-sm font-bold text-brand transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                {isAr ? "←" : "→"}
              </span>
            </Link>
            <p className="mt-2 leading-8 text-muted">
              {f.departments.map((d) => d[locale]).join(isAr ? "، " : ", ")}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href={`/${locale}/faculties`}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-brand px-6 py-3 text-sm font-bold text-brand transition hover:bg-brand hover:text-white"
        >
          {isAr ? "استعراض دليل الكليات والتخصصات الكامل" : "Explore Full Faculties Directory"}
        </Link>
      </div>
    </section>
  );
}
export default FacultiesPreview;
