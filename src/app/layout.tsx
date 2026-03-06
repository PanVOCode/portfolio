import type { Metadata } from "next";
import { IBM_Plex_Sans, Unbounded } from "next/font/google";
import { CustomCursor } from "@/components/custom-cursor";
import "./globals.css";

const headingFont = Unbounded({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
});

const bodyFont = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Пан Владимир — разработка под ключ",
  description:
    "Сайты, Telegram-боты, TMA и AI-системы под ключ. Экспресс-разработка сайтов с первыми результатами в день обращения.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
