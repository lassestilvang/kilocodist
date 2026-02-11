import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KiloCodist - Code directly from Todoist",
  description:
    "Turn your Todoist tasks into code. The AI-powered coding assistant that integrates directly with your development workflow.",
  keywords: [
    "todoist",
    "coding",
    "ai",
    "developer tools",
    "vs code",
    "jetbrains",
    "productivity",
    "task management",
  ],
  authors: [{ name: "KiloCodist" }],
  openGraph: {
    title: "KiloCodist - Code directly from Todoist",
    description:
      "Turn your Todoist tasks into code. The AI-powered coding assistant that integrates directly with your development workflow.",
    type: "website",
    locale: "en_US",
    siteName: "KiloCodist",
  },
  twitter: {
    card: "summary_large_image",
    title: "KiloCodist - Code directly from Todoist",
    description:
      "Turn your Todoist tasks into code. The AI-powered coding assistant that integrates directly with your development workflow.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0a] text-white`}>
        {children}
      </body>
    </html>
  );
}
