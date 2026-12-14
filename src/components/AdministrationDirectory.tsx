"use client";

import { useState } from "react";
import { Search, ExternalLink, Building2, Info, X } from "lucide-react";
import { adminGroups, adminUnits, type AdminGroup, type AdminUnit } from "@/data/administrationsData";
import { norm, type Locale } from "@/data/universityData";

export default function AdministrationDirectory({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  const [group, setGroup] = useState<AdminGroup | "all">("all");
  const [query, setQuery] = useState("");
  const [selectedPortal, setSelectedPortal] = useState<AdminUnit | null>(null);

  const filtered = adminUnits.filter((unit) => {
    const matchesGroup = group === "all" || unit.group === group;
    const q = norm(query);
    if (!q) return matchesGroup;
    const inName = norm(unit.name.ar).includes(q) || norm(unit.name.en).includes(q);
    const inSummary = norm(unit.summary.ar).includes(q) || norm(unit.summary.en).includes(q);
    const inSections = unit.sections?.some(
      (s) => norm(s.ar).includes(q) || norm(s.en).includes(q)
    );
    return matchesGroup && (inName || inSummary || inSections);
  });

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-10">
      {/* ترويسة الصفحة */}
      <div className="mb-10 rounded-3xl border border-line bg-brand p-8 text-white shadow-lg md:p-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-xs font-bold text-gold">
          <Building2 className="h-4 w-4" />
          <span>
            {isAr ? "الهيكل الإداري والخدمي والرقمي" : "Administrative, Service & Digital Structure"}
          </span>
        </div>
        <h1 className="text-3xl font-extrabold md:text-5xl">
          {isAr ? "العمادات والإدارات والمنصات" : "Deanships, Administrations & Portals"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
          {isAr
            ? "دليل شامل لكافة عمادات الجامعة، الأمانات، الإدارات، المراكز المتخصصة، والأنظمة الإلكترونية المساندة للعملية التعليمية والبحثية."
            : "A comprehensive directory of all university deanships, secretariats, administrations, specialized centers, and supporting e-portals."}
        </p>
      </div>

      {/* شريط البحث وأزرار التصنيف */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-xl">
          <Search size={20} className="pointer-events-none absolute start-4 top-3.5 text-accent" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr ? "ابحث عن عمادة، إدارة، مركز، أو منصة..." : "Search deanship, administration, center, or portal..."
            }
            className="h-12 w-full rounded-xl border-2 border-line bg-page pe-4 ps-12 focus:border-brand focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {adminGroups.map((g) => (
            <button
              key={g.id}
              onClick={() => setGroup(g.id)}
              className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                group === g.id
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-soft hover:border-brand"
              }`}
            >
              {g.label[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* شبكة البطاقات */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((unit) => (
          <article
            key={unit.id}
            className="flex flex-col rounded-2xl border border-line border-t-4 border-t-brand bg-soft p-6 transition hover:border-gold"
          >
            <h2 className="text-xl font-bold text-accent">{unit.name[locale]}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{unit.summary[locale]}</p>

            {/* الأقسام التابعة للإدارة إن وجدت */}
            {unit.sections && unit.sections.length > 0 && (
              <div className="mt-4 border-t border-line pt-3">
                <p className="mb-2 text-xs font-bold text-brand">
                  {isAr ? "الأقسام والوحدات التابعة:" : "Affiliated Sections:"}
                </p>
                <ul className="list-disc space-y-1 ps-5 text-xs text-muted">
                  {unit.sections.map((sec) => (
                    <li key={sec.en}>{sec[locale]}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* زر معاينة الربط بالنظام */}
            {unit.externalUrl && (
              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedPortal(unit)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand/10 px-4 py-2 text-xs font-bold text-brand transition hover:bg-brand hover:text-white"
                >
                  <span>{isAr ? "الدخول إلى البوابة" : "Access Portal"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-muted">
          {isAr ? "لا توجد نتائج مطابقة لبحثك." : "No matching results found."}
        </p>
      )}

      {/* نافذة توضيحية للعرض التجريبي */}
      {selectedPortal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPortal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-line bg-page p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-brand">
                <Info className="h-5 w-5 shrink-0" />
                <h3 className="text-lg font-bold">{selectedPortal.name[locale]}</h3>
              </div>
              <button
                onClick={() => setSelectedPortal(null)}
                className="rounded-lg p-1 text-muted hover:bg-soft"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-7 text-muted">
              {isAr
                ? "هذا الرابط مهيأ للربط المباشر مع النظام الداخلي على خادم الجامعة فور اعتماد البوابة وتفعيل المسار من قِبل مركز تقانة المعلومات:"
                : "This link is configured to connect directly to the university server system once the portal is approved by CITC:"}
            </p>

            <div
              dir="ltr"
              className="mt-3 rounded-xl border border-line bg-soft px-3 py-2 text-xs font-mono text-accent break-all"
            >
              {selectedPortal.externalUrl}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <a
                href={selectedPortal.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-line px-4 py-2 text-xs font-bold text-muted hover:border-brand hover:text-brand"
              >
                {isAr ? "فتح الرابط الخارجي" : "Open External Link"}
              </a>
              <button
                type="button"
                onClick={() => setSelectedPortal(null)}
                className="rounded-xl bg-brand px-5 py-2 text-xs font-bold text-white hover:opacity-90"
              >
                {isAr ? "إغلاق" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
