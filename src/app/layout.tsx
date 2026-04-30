import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BuildElite — We Turn Your Startup Idea Into a Real Business",
  description:
    "From idea to website, AI tools, and launch — done for you. BuildElite helps students and early professionals build, launch, and grow their startups fast.",
  keywords: [
    "startup builder",
    "startup agency",
    "build startup",
    "website development",
    "AI tools",
    "launch startup",
    "BuildElite",
  ],
  openGraph: {
    title: "BuildElite — We Turn Your Startup Idea Into a Real Business",
    description:
      "From idea to website, AI tools, and launch — done for you.",
    url: "https://buildelite.agency",
    siteName: "BuildElite",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} h-full antialiased`}>
      <body className="noise-bg min-h-full flex flex-col font-[var(--font-body)]">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 relative z-10">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
