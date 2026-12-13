"use client";

import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Globe,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";
import { university, type Locale } from "@/data/universityData";

export function Footer({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    {
      label: isAr ? "دليل الكليات" : "Faculties Directory",
      href: `/${locale}/faculties`,
    },
    {
      label: isAr ? "عن الجامعة" : "About University",
      href: `/${locale}#stats`,
    },
    {
      label: isAr ? "الأخبار والإعلانات" : "News & Announcements",
      href: `/${locale}#news`,
    },
    {
      label: isAr ? "الخدمات الطلابية" : "Student Services",
      href: `/${locale}#services`,
    },
  ];

  const academicLinks = [
    {
      label: isAr ? "بوابة التعليم الإلكتروني" : "E-Learning Portal",
      href: `/${locale}#services`,
    },
    {
      label: isAr ? "الاستعلام عن النتائج" : "Exam Results",
      href: `/${locale}#services`,
    },
    {
      label: isAr ? "التقويم الأكاديمي" : "Academic Calendar",
      href: `/${locale}#services`,
    },
    {
      label: isAr ? "شروط القبول والتقديم" : "Admissions Guide",
      href: `/${locale}/faculties`,
    },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 transition-colors">
      {/* الشريط الزمردي العلوي للتذييل */}
      <div className="h-1.5 w-full bg-gradient-to-r from-emerald-800 via-emerald-600 to-amber-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* العمود الأول: هوية الجامعة */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/image/logo.webp"
                alt={university.name[locale]}
                className="w-12 h-12 object-contain rounded-xl bg-white p-1 shadow-sm"
              />

              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">
                  {university.name[locale]}
                </h3>
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {isAr ? "تأسست 1934 • الدويم" : "Est. 1934 • Ed Dueim"}
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {university.about[locale]}
            </p>
            <div className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs font-semibold">
              {isAr ? "الماضي • الحاضر • المستقبل" : "Past • Present • Future"}
            </div>
          </div>

          {/* العمود الثاني: روابط سريعة */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">
              {isAr ? "روابط سريعة" : "Quick Links"}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: الخدمات الأكاديمية */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">
              {isAr ? "الخدمات الأكاديمية" : "Academic Services"}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {academicLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الرابع: تواصل معنا */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-sm uppercase tracking-wider">
              {isAr ? "تواصل معنا" : "Contact Us"}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" />
                <span>{university.address[locale]}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <a
                  href="mailto:info@uofb.edu.sd"
                  className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                  dir="ltr"
                >
                  info@uofb.edu.sd
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <a
                  href="https://uofb.edu.sd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                  dir="ltr"
                >
                  www.uofb.edu.sd
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span dir="ltr">+249 (0) 531 822 100</span>
              </li>
            </ul>
          </div>
        </div>

        {/* الشريط السفلي لحقوق النشر */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {currentYear} {university.name[locale]}.{" "}
            {isAr ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>
          <div className="flex items-center gap-4">
            <span>
              {isAr ? "أمانة الشؤون العلمية" : "Academic Affairs Secretariat"}
            </span>
            <span>•</span>
            <span>{isAr ? "ولاية النيل الأبيض" : "White Nile State"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
