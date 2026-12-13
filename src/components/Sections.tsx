"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, CalendarDays, FileCheck, UserPlus, X, CheckCircle2, Search, ArrowLeft, ArrowRight } from "lucide-react";
import { news, services, stats, university, faculties, type Locale } from "@/data/universityData";

type P = { locale: Locale };
const icons = { elearning: BookOpen, results: FileCheck, calendar: CalendarDays, apply: UserPlus };
const wrap = "mx-auto max-w-6xl px-4";

export function QuickAccessHub({ locale }: P) {
  const isAr = locale === "ar";
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [track, setTrack] = useState<"scientific" | "literary">("scientific");
  const [percentage, setPercentage] = useState<string>("");
  const [studentId, setStudentId] = useState<string>("");
  const [showResult, setShowResult] = useState<boolean>(false);

  const numericPercent = parseFloat(percentage) || 0;
  const eligibleFaculties = faculties.filter((f) => {
    if (f.id === "grad") return false;
    if (track === "literary") return f.category === "humanities" && numericPercent >= 50;
    if (f.id === "med") return numericPercent >= 80;
    if (f.id === "sci" || f.id === "agr") return numericPercent >= 60;
    return numericPercent >= 50;
  });

  const handleCloseModal = () => {
    setActiveModal(null);
    setShowResult(false);
    setStudentId("");
    setPercentage("");
  };

  return (
    <section id="services" className={`${wrap} pb-16`}>
      <h2 className="text-2xl font-bold">{isAr ? "خدمات الطلاب" : "Student services"}</h2>
      <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => {
          const Icon = icons[s.id];
          return (
            <li key={s.id} id={s.id}>
              <button
                type="button"
                onClick={() => setActiveModal(s.id)}
                className="w-full text-start scroll-mt-20 rounded-2xl border border-line bg-surface p-5 transition-all hover:border-brand hover:shadow-md group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <Icon className="text-gold transition-transform group-hover:scale-110" size={28} />
                  {isAr ? (
                    <ArrowLeft className="w-4 h-4 text-muted group-hover:text-brand transition-colors" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-muted group-hover:text-brand transition-colors" />
                  )}
                </div>
                <h3 className="mt-4 font-bold group-hover:text-brand transition-colors">{s.label[locale]}</h3>
                <p className="mt-1 text-sm text-muted">{s.hint[locale]}</p>
                <p className="mt-3 text-xs font-semibold text-brand">
                  {isAr ? "افتح الخدمة الآن ←" : "Open service →"}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-line bg-page p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseModal}
              aria-label={isAr ? "إغلاق" : "Close"}
              className="absolute top-4 end-4 rounded-lg p-1.5 text-muted hover:bg-soft hover:text-ink transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === "apply" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-brand">
                  <UserPlus className="w-6 h-6" />
                  <h3 className="text-xl font-bold">
                    {isAr ? "حاسبة القبول والتوجيه الجامعي" : "Admissions Eligibility Finder"}
                  </h3>
                </div>
                <p className="text-sm text-muted">
                  {isAr
                    ? "اختر مساقك في الشهادة الثانوية وأدخل نسبتك المئوية لمعرفة الكليات المتاحة لك:"
                    : "Select your secondary school track and enter your percentage to view eligible faculties:"}
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setTrack("scientific")}
                    className={`rounded-xl border py-2.5 text-sm font-bold transition-all ${
                      track === "scientific" ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink hover:border-brand"
                    }`}
                  >
                    {isAr ? "المساق العلمي" : "Scientific Track"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrack("literary")}
                    className={`rounded-xl border py-2.5 text-sm font-bold transition-all ${
                      track === "literary" ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink hover:border-brand"
                    }`}
                  >
                    {isAr ? "المساق الأدبي" : "Literary Track"}
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5 text-muted">
                    {isAr ? "النسبة المئوية (%)" : "Percentage (%)"}
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="100"
                    placeholder={isAr ? "مثال: 75" : "e.g. 75"}
                    value={percentage}
                    onChange={(e) => setPercentage(e.target.value)}
                    className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm focus:border-brand focus:outline-none"
                  />
                </div>
                {numericPercent >= 50 && (
                  <div className="mt-4 max-h-48 overflow-y-auto rounded-xl border border-line bg-surface p-3 space-y-2">
                    <p className="text-xs font-bold text-brand">
                      {isAr ? `الكليات المتاحة لنسبتك (${eligibleFaculties.length} كليات):` : `Eligible faculties (${eligibleFaculties.length}):`}
                    </p>
                    {eligibleFaculties.map((f) => (
                      <Link
                        key={f.id}
                        href={`/${locale}/faculties/${f.id}`}
                        onClick={handleCloseModal}
                        className="flex items-center justify-between rounded-lg bg-page p-2.5 text-sm hover:border-brand border border-transparent transition-all"
                      >
                        <span className="font-medium">{f.name[locale]}</span>
                        <span className="text-xs text-brand font-semibold">{isAr ? "تفاصيل الكلية ←" : "Details →"}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
            {activeModal === "results" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-brand">
                  <FileCheck className="w-6 h-6" />
                  <h3 className="text-xl font-bold">{isAr ? "بوابة الاستعلام عن النتائج" : "Exam Results Portal"}</h3>
                </div>
                <p className="text-sm text-muted">
                  {isAr ? "أدخل الرقم الجامعي الخاص بك لعرض بيان النتيجة الفصلي (نموذج تجريبي):" : "Enter your Student ID to view your semester result (Demo):"}
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (studentId.trim()) setShowResult(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    required
                    placeholder={isAr ? "أدخل الرقم الجامعي (مثال: 20221045)" : "Enter Student ID (e.g. 20221045)"}
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value);
                      setShowResult(false);
                    }}
                    className="flex-1 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm focus:border-brand focus:outline-none"
                  />
                  <button type="submit" className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white hover:opacity-90 flex items-center gap-1.5">
                    <Search className="w-4 h-4" />
                    <span>{isAr ? "استعلام" : "Search"}</span>
                  </button>
                </form>
                {showResult && (
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{isAr ? "تم العثور على النتيجة المعتمدة" : "Approved Result Found"}</span>
                    </div>
                    <p><span className="text-muted">{isAr ? "الرقم الجامعي:" : "Student ID:"}</span> <span className="font-bold" dir="ltr">{studentId}</span></p>
                    <p><span className="text-muted">{isAr ? "المعدل الفصلي:" : "Semester GPA:"}</span> <span className="font-bold">3.42 / 4.00</span></p>
                    <p><span className="text-muted">{isAr ? "الحالة الأكاديمية:" : "Academic Status:"}</span> <span className="font-bold text-emerald-600">{isAr ? "ناجح ومنقول للفصل التالي" : "Passed - Promoted"}</span></p>
                  </div>
                )}
              </div>
            )}

            {activeModal === "calendar" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-brand">
                  <CalendarDays className="w-6 h-6" />
                  <h3 className="text-xl font-bold">{isAr ? "التقويم الأكاديمي 2026 / 2027" : "Academic Calendar 2026 / 2027"}</h3>
                </div>
                <ul className="divide-y divide-line text-sm">
                  <li className="py-2.5 flex justify-between">
                    <span className="font-medium">{isAr ? "بداية التسجيل واستخراج البطاقات" : "Registration & ID Cards"}</span>
                    <span className="text-brand font-bold">{isAr ? "1 ديسمبر 2026" : "Dec 1, 2026"}</span>
                  </li>
                  <li className="py-2.5 flex justify-between">
                    <span className="font-medium">{isAr ? "انطلاق الدراسة للفصل الأول" : "First Semester Classes Begin"}</span>
                    <span className="text-brand font-bold">{isAr ? "15 ديسمبر 2026" : "Dec 15, 2026"}</span>
                  </li>
                  <li className="py-2.5 flex justify-between">
                    <span className="font-medium">{isAr ? "امتحانات نهاية الفصل الأول" : "First Semester Final Exams"}</span>
                    <span className="text-brand font-bold">{isAr ? "25 مارس 2027" : "Mar 25, 2027"}</span>
                  </li>
                  <li className="py-2.5 flex justify-between">
                    <span className="font-medium">{isAr ? "إعلان النتائج وبداية العطلة" : "Results & Semester Break"}</span>
                    <span className="text-brand font-bold">{isAr ? "20 أبريل 2027" : "Apr 20, 2027"}</span>
                  </li>
                </ul>
              </div>
            )}

            {activeModal === "elearning" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-brand">
                  <BookOpen className="w-6 h-6" />
                  <h3 className="text-xl font-bold">{isAr ? "منصة التعليم الإلكتروني (Low-Data)" : "E-Learning Portal (Low-Data)"}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  {isAr
                    ? "تم تصميم نظام إدارة التعلم في جامعة بخت الرضا ليعمل بكفاءة عالية حتى مع سرعات الإنترنت المحدودة، مما يتيح تحميل المحاضرات المضغوطة وتسليم التكليفات."
                    : "The University of Bakht Alruda LMS is optimized for low-bandwidth connections, allowing students to download compressed lectures and submit assignments smoothly."}
                </p>
                <div className="rounded-xl bg-surface border border-line p-3.5 text-xs space-y-1.5">
                  <p className="font-bold text-ink">{isAr ? "خطوات الدخول للطلاب:" : "Student Login Steps:"}</p>
                  <p className="text-muted">1. {isAr ? "استخدم الرقم الجامعي كاسم مستخدم." : "Use your Student ID as your username."}</p>
                  <p className="text-muted">2. {isAr ? "كلمة المرور الافتراضية هي الرقم الوطني أو رقم الجلوس." : "Default password is your National ID or Seat Number."}</p>
                </div>
                <a
                  href="https://uofb.edu.sd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center rounded-xl bg-brand py-2.5 text-sm font-bold text-white hover:opacity-90 transition-opacity"
                >
                  {isAr ? "الانتقال إلى البوابة الرسمية للجامعة ↗" : "Go to Official University Portal ↗"}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export function StatsSection({ locale }: P) {
  const isAr = locale === "ar";
  return (
    <section id="stats" className="bg-brand py-16 text-white">
      <div className={wrap}>
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-gold mb-3">
              {isAr ? "تاريخ عريق ومستقبل واعد" : "Rich Heritage & Promising Future"}
            </span>
            <p className="text-lg leading-8 text-white/95">{university.about[locale]}</p>
            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2">
              {stats.map((s) => (
                <div key={s.label.en} className="flex flex-col-reverse border-s-4 border-gold ps-4">
                  <dt className="text-sm text-white/80">{s.label[locale]}</dt>
                  <dd className="text-3xl font-bold">
                    <bdi dir="ltr">{s.value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="overflow-hidden rounded-2xl border-4 border-white/15 shadow-2xl">
            <img
              src="/image/admin-building.webp"
              alt={isAr ? "مبنى إدارة جامعة بخت الرضا" : "University of Bakht Alruda Administration Building"}
              className="h-72 w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewsSection({ locale }: P) {
  const isAr = locale === "ar";
  const fmt = new Intl.DateTimeFormat(isAr ? "ar-SD" : "en-GB", { dateStyle: "long" });
  return (
    <section id="news" className="bg-soft py-16">
      <div className={wrap}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold">{isAr ? "الأخبار والإعلانات" : "News and announcements"}</h2>
            <p className="mt-2 text-sm text-muted">
              {isAr ? "آخر المستجدات الأكاديمية والفعاليات في الحرم الجامعي بالدويم" : "Latest academic updates and campus events in Ed Dueim"}
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
            <img
              src="/image/history-1934.webp"
              alt={isAr ? "الحرم الجامعي بخت الرضا" : "Bakht Alruda Historic Campus"}
              className="h-64 w-full object-cover"
            />
            <div className="p-5">
              <span className="text-xs font-bold text-brand">
                {isAr ? "منارة التعليم في السودان" : "Beacon of Education in Sudan"}
              </span>
              <h3 className="mt-1 font-bold text-lg">
                {isAr ? "الحياة الأكاديمية في الدويم" : "Academic Life in Ed Dueim"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {isAr
                  ? "تواصل الجامعة رسالتها التعليمية والبحثية في بيئة جامعية تجمع بين عراقة معهد التربية وتطور الكليات الحديثة."
                  : "The university continues its educational and research mission in a campus blending historic heritage with modern faculties."}
              </p>
            </div>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface px-6">
            {news.map((n) => (
              <li key={n.id} className="grid gap-1 py-6 sm:grid-cols-[150px_1fr]">
                <time dateTime={n.date} className="text-sm text-muted">
                  {fmt.format(new Date(n.date))}
                </time>
                <div>
                  <h3 className="font-bold">{n.title[locale]}</h3>
                  <p className="mt-1 text-sm text-muted">{n.body[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

