import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shaurya Shandilya - Law Student Portfolio",
    template: "%s | Shaurya Shandilya",
  },
  description:
    "BA LLB student at Asian Law College, Delhi. Passionate about justice, legal research, and child rights law. Experienced in legal internships at Kumar Chandiwal & Associates and The Amikus Qriae.",
  keywords: [
    "law student",
    "legal intern",
    "BA LLB",
    "Asian Law College",
    "legal research",
    "child rights law",
    "POCSO law",
    "legal drafting",
    "Delhi law student",
    "legal portfolio",
    "justice",
    "legal career",
    "Shaurya Shandilya",
  ],
  authors: [{ name: "Shaurya Shandilya" }],
  creator: "Shaurya Shandilya",
  publisher: "Shaurya Shandilya",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
