import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import FacultyDirectory from "@/components/FacultyDirectory";
import { university, faculties, type Locale } from "@/data/universityData";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = (await params).locale as Locale;
  return {
    title: `${l === "ar" ? "دليل الكليات" : "Faculties"} | ${university.name[l]}`,
    description:
      l === "ar"
        ? "تصفح كليات جامعة بخت الرضا وأقسامها."
        : "Browse the faculties and departments of the University of Bakht Alruda.",
    alternates: { languages: { ar: "/ar/faculties", en: "/en/faculties" } },
  };
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  const isAr = locale === "ar";

  return (
    <>
      <Navbar locale={locale} />
      <main className="mx-auto min-h-screen max-w-6xl px-4 py-10">
        {/* ترويسة مصورة لدليل الكليات */}
        <div className="relative mb-10 overflow-hidden rounded-3xl border border-line bg-brand text-white shadow-lg">
          <img
            src="/image/faculties-banner.webp"
            alt={isAr ? "كليات جامعة بخت الرضا" : "University of Bakht Alruda Faculties"}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="relative bg-gradient-to-t from-black/70 via-black/40 to-transparent p-8 md:p-12">
            <span className="mb-3 inline-block rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-xs font-bold text-gold">
              {isAr
                ? `${faculties.length} كلية ومعهد أكاديمي`
                : `${faculties.length} Faculties & Institutes`}
            </span>
            <h1 className="text-3xl font-bold md:text-5xl">
              {isAr ? "دليل الكليات والأقسام" : "Faculties & Departments Directory"}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
              {isAr
                ? "استكشف التخصصات العلمية، الطبية، التربوية، والإنسانية في جامعة بخت الرضا وتعرف على الدرجات العلمية المتاحة في كل كلية."
                : "Explore scientific, medical, educational, and humanities programmes at the University of Bakht Alruda."}
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="py-12 text-center text-muted">
              {isAr ? "جاري تحميل الدليل..." : "Loading directory..."}
            </div>
          }
        >
          <FacultyDirectory locale={locale} />
        </Suspense>
      </main>
    </>
  );
}
