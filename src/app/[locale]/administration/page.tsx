import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AdministrationDirectory from "@/components/AdministrationDirectory";
import { university, type Locale } from "@/data/universityData";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = (await params).locale as Locale;
  return {
    title: `${l === "ar" ? "العمادات والإدارات" : "Deanships & Administrations"} | ${university.name[l]}`,
    description:
      l === "ar"
        ? "دليل عمادات وإدارات ومراكز والمنصات الإلكترونية لجامعة بخت الرضا."
        : "Directory of deanships, administrations, centers, and portals of the University of Bakht Alruda.",
    alternates: { languages: { ar: "/ar/administration", en: "/en/administration" } },
  };
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;

  return (
    <>
      <Navbar locale={locale} />
      <AdministrationDirectory locale={locale} />
    </>
  );
}
