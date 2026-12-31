// @ts-ignore
import "../globals.css";

import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { university, type Locale } from "@/data/universityData";
import { Footer } from "@/components/Footer";

const ar = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-ar",
  display: "swap",
});

const en = Inter({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
});

export const generateStaticParams = () => [{ locale: "ar" }, { locale: "en" }];

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const l = (await params).locale as Locale;
  return {
    metadataBase: new URL("https://bakht-alruda-2026.vercel.app"),
    title: university.name[l],
    description: university.about[l],
    icons: {
      icon: "/image/logo.webp",
      apple: "/image/logo.webp",
    },
    openGraph: {
      title: university.name[l],
      description: university.tagline[l],
      images: ["/image/hero-campus.jpg"],
      locale: l === "ar" ? "ar_SD" : "en_US",
      type: "website",
    },
  };
}

export default async function Layout({ children, params }: Props) {
  const { locale } = await params;
  if (locale !== "ar" && locale !== "en") notFound();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${ar.variable} ${en.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-page font-sans text-ink antialiased flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex-1">{children}</div>
          <Footer locale={locale} />
        </ThemeProvider>
      </body>
    </html>
  );
}
