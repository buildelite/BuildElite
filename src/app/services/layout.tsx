import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — BuildElite | Startup Build, AI Tools, SEO & Launch",
  description:
    "We build websites, integrate AI tools, and launch your startup with SEO — all done for you. Explore our services.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
