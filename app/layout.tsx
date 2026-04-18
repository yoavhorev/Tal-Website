import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Rubik } from "next/font/google";
import "./globals.css";

const frankRuhl = Frank_Ruhl_Libre({
  variable: "--font-frank",
  subsets: ["latin", "hebrew"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin", "hebrew"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ד״ר טל קובל · כירורגיה אוקולופלסטית",
  description:
    "ד״ר טל קובל — כירורגית אוקולופלסטית: ניתוחי עפעפיים, DCR והליכים נלווים. אתר מידע כללי.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${frankRuhl.variable} ${rubik.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-[var(--color-ink)]">{children}</body>
    </html>
  );
}
