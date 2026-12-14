"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { categories, faculties, norm, type Locale } from "@/data/universityData";
import { details } from "@/data/facultyDetails";

export default function FacultyDirectory({ locale }: { locale: Locale }) {
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [cat, setCat] = useState("all");
  const ar = locale === "ar";

  useEffect(() => {
    setQ(searchParams.get("q") || "");
  }, [searchParams]);

  const list = faculties.filter(
    (f) =>
      (cat === "all" || f.category === cat) &&
      [f.name, ...f.departments].some(
        (x) => norm(x.ar).includes(norm(q)) || norm(x.en).includes(norm(q))
      )
  );

  return (
    <Tabs value={cat} onValueChange={setCat} dir={ar ? "rtl" : "ltr"}>
      <div className="relative mb-5 max-w-xl">
        <Search size={20} className="pointer-events-none absolute start-4 top-3.5 text-accent" />
        <input
          id="site-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label={ar ? "بحث في الكليات" : "Search faculties"}
          placeholder={ar ? "اسم الكلية أو القسم" : "Faculty or department name"}
          className="h-12 w-full rounded-xl border-2 border-line bg-page pe-4 ps-12"
        />
      </div>
      <TabsList>
        {categories.map((c) => (
          <TabsTrigger key={c.id} value={c.id}>
            {c.label[locale]}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value={cat}>
        <p role="status" className="my-5">
          {ar ? `عدد النتائج: ${list.length}` : `Results: ${list.length}`}
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((f) => (
            <li key={f.id}>
              <Link
                href={`/${locale}/faculties/${f.id}`}
                className="flex h-full flex-col rounded-2xl border border-line border-t-4 border-t-brand bg-soft p-6 hover:border-gold"
              >
                <h2 className="text-xl font-bold text-accent">{f.name[locale]}</h2>
                <p className="mb-5 mt-3 leading-7">{details[f.id]?.about[locale]}</p>
                <p className="mt-auto text-sm font-bold">
                  {ar ? "الأقسام" : "Departments"}: {f.departments.length}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        {!list.length && (
          <p>
            {ar
              ? "لا توجد كلية مطابقة. جرّب كلمة أخرى أو اختر «الكل»."
              : "No matching faculty. Try another word or choose All."}
          </p>
        )}
      </TabsContent>
    </Tabs>
  );
}
