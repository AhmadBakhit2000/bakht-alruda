"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NotFound() {
  const en = usePathname().startsWith("/en");
  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-5 px-4 text-center">
      <div className="grid h-48 w-40 place-content-center rounded-b-3xl rounded-t-lg border-8 border-gold bg-brand text-5xl font-bold text-white">404</div>
      <h1 className="text-2xl font-bold">{en ? "This page doesn’t exist" : "هذه الصفحة غير موجودة"}</h1>
      <p>{en ? "Check the address or browse the faculties." : "تأكد من العنوان أو تصفّح الكليات."}</p>
      <Link href={en ? "/en/faculties" : "/ar/faculties"} className="rounded-lg bg-brand px-6 py-3 text-white">{en ? "Browse faculties" : "تصفّح الكليات"}</Link>
    </main>
  );
}
