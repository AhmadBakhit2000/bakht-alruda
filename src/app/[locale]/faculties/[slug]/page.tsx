import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { faculties, university, type Locale } from "@/data/universityData";
import { admission, degreeNames, details } from "@/data/facultyDetails";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  const locales: Locale[] = ["ar", "en"];
  return locales.flatMap((locale) =>
    faculties.map((f) => ({ locale, slug: f.id }))
  );
}

// ربط كل كلية بالصورة المناسبة لها من مجلد public/image
const facultyImages: Record<string, string> = {
  med: "/image/faculty-med.webp",
  agr: "/image/faculty-agr.webp",
  sci: "/image/faculty-science.webp",
  grad: "/image/faculty-grad.webp",
  "edu-sec": "/image/history-1934.webp",
  "edu-basic": "/image/student-life.webp",
  "edu-nema": "/image/student-life.webp",
  econ: "/image/admin-building.webp",
  arts: "/image/history-1934.webp",
  law: "/image/admin-building.webp",
  dev: "/image/student-life.webp",
};

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  const f = faculties.find((x) => x.id === slug);
  const d = details[slug];
  if (!f || !d) notFound();
  return { l: locale as Locale, f, d };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l, f, d } = await load(params);
  const bannerImg = facultyImages[f.id] || "/image/faculties-banner.webp";

  return {
    title: `${f.name[l]} | ${university.name[l]}`,
    description: d.about[l],
    alternates: { languages: { ar: `/ar/faculties/${f.id}`, en: `/en/faculties/${f.id}` } },
    openGraph: {
      title: `${f.name[l]} | ${university.name[l]}`,
      description: d.about[l],
      images: [{ url: bannerImg }],
    },
  };
}

export default async function Page({ params }: Props) {
  const { l, f, d } = await load(params);
  const ar = l === "ar";
  const h2 = "mb-4 text-2xl font-bold text-accent";
  const bannerImg = facultyImages[f.id] || "/image/faculties-banner.webp";

  return (
    <>
      <Navbar locale={l} />
      <main>
        {/* ترويسة الكلية مع صورتها المخصصة في الخلفية */}
        <header className="relative overflow-hidden border-b-8 border-gold bg-brand py-16 text-white">
          <img
            src={bannerImg}
            alt={f.name[l]}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="relative mx-auto max-w-4xl px-4">
            <Link
              href={`/${l}/faculties`}
              className="inline-flex items-center gap-1 underline transition-colors hover:text-gold"
            >
              {ar ? "← كل الكليات" : "← All faculties"}
            </Link>
            <h1 className="mt-4 text-4xl font-bold leading-snug">{f.name[l]}</h1>
            <p className="mt-3 text-lg leading-8 text-white/95">{d.about[l]}</p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl space-y-12 px-4 py-12">
          {/* بطاقة صورة الكلية */}
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
            <img
              src={bannerImg}
              alt={f.name[l]}
              className="h-64 w-full object-cover md:h-80"
            />
          </div>

          <section>
            <h2 className={h2}>{ar ? "كلمة العميد" : "Dean’s message"}</h2>
            <blockquote className="border-s-4 border-gold ps-5 text-lg leading-9">{d.dean[l]}</blockquote>
          </section>

          <section>
            <h2 className={h2}>{ar ? "الأقسام العلمية" : "Departments"}</h2>
            <ul className="grid gap-3 sm:grid-cols-3">
              {f.departments.map((x) => (
                <li key={x.en} className="rounded-xl border border-line bg-soft p-4 font-bold">
                  {x[l]}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={h2}>{ar ? "الدرجات العلمية" : "Degrees awarded"}</h2>
            <ul className="flex flex-wrap gap-3">
              {d.degrees.map((x) => (
                <li key={x} className="rounded-full border-2 border-gold px-5 py-2 font-medium">
                  {degreeNames[x][l]}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={h2}>{ar ? "شروط القبول العامة" : "General admission requirements"}</h2>
            <ul className="list-disc space-y-2 ps-6 leading-8">
              {admission.map((x) => (
                <li key={x.en}>{x[l]}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
