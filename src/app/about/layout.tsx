import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — BuildElite | Founder-Led Startup Builder",
  description:
    "BuildElite is a founder-led startup building agency. We turn ideas into real products with AI-powered tools, fast delivery, and clear outcomes.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
