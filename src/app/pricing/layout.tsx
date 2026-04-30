import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — BuildElite | Startup Packages from ₹15k",
  description:
    "Choose your startup build plan. Starter, Growth, or Elite — transparent pricing with clear deliverables. Launch in 5–14 days.",
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
