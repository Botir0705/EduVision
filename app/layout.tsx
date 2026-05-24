import "./globals.css";
import type { Metadata } from "next";
import Nav from "@/components/nav";
import { getLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "EduVision — Your career GPS for the AI era",
  description:
    "AI-assisted future career intelligence. Discover the careers that fit you, that the AI economy will reward, and the exact next steps to get there.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body className="font-sans antialiased">
        <Nav />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
