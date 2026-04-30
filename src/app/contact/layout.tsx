import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — BuildElite | Book a Free Call",
  description:
    "Get in touch with BuildElite. Share your startup idea and book a free consultation call. We respond within 24 hours.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
