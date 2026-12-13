"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { nav, university, type Locale } from "@/data/universityData";

const btn = "grid h-10 min-w-10 place-items-center rounded-lg hover:bg-soft";

export default function Navbar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const ar = locale === "ar";
  const path = usePathname();
  const router = useRouter();
  const links = nav.map((g) => (
    <details key={g.label.en} name="nav" className="relative">
      <summary className="flex cursor-pointer list-none items-center gap-1 py-2">{g.label[locale]}<ChevronDown size={16} /></summary>
      <ul className="z-10 min-w-48 rounded-lg border border-line bg-page p-2 md:absolute md:start-0">
        {g.items.map((i) => (
          <li key={i.href}><a href={`/${locale}${i.href}`} className="block rounded p-2 hover:bg-soft" onClick={(e) => { e.currentTarget.closest("details")?.removeAttribute("open"); setOpen(false); }}>{i.label[locale]}</a></li>
        ))}
      </ul>
    </details>
  ));
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page">
      <div className="bg-accent px-4 py-1.5 text-center text-xs font-bold text-white">
        {locale === "ar"
          ? "مبادرة تطوعية مقترحة لتطوير البوابة الإلكترونية لجامعة بخت الرضا — تصميم وتطوير: أحمدالمبارك بخيت"
          : "Proposed Voluntary Initiative for University of Bakht Alruda Portal — Designed & Developed by: Ahmad Bakhit"}
        </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Link href={`/${locale}`} className="me-auto flex items-center gap-2.5 font-bold text-accent">
          <img
            src="/image/logo.webp"
            alt={university.name[locale]}
            className="h-9 w-9 rounded-full object-contain bg-white p-0.5 shadow-sm"
          />
          <span>{university.name[locale]}</span>
        </Link>
        <nav className="me-4 hidden gap-6 md:flex">{links}</nav>
        <button className={btn} aria-label={ar ? "بحث" : "Search"} onClick={() => { const el = document.getElementById("site-search"); if (el) el.focus(); else router.push(`/${locale}/faculties`); }}><Search size={20} /></button>
        <Link href={path.replace(/^\/(ar|en)/, ar ? "/en" : "/ar")} className={btn} hrefLang={ar ? "en" : "ar"}>{ar ? "EN" : "ع"}</Link>
        <button className={btn} aria-label={ar ? "تبديل المظهر" : "Toggle theme"} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <Moon size={20} className="dark:hidden" /><Sun size={20} className="hidden dark:block" />
        </button>
        <button className={`${btn} md:hidden`} aria-label={ar ? "القائمة" : "Menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="border-t border-line px-4 py-2 md:hidden">{links}</nav>}
    </header>
  );
}
