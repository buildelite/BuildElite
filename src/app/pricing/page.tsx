"use client";

import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  GlowButton,
  SectionHeading,
} from "@/components/Motion";

const plans = [
  {
    name: "Starter",
    tagline: "Get Online",
    price: "₹15k–30k",
    description: "Perfect for founders who want to get their idea online quickly with a professional presence.",
    delivery: "5–7 days",
    features: [
      { text: "Website or App (custom-built)", included: true },
      { text: "Basic UI/UX Design", included: true },
      { text: "Mobile Responsive", included: true },
      { text: "Custom Domain Setup", included: true },
      { text: "AI Tool Integration", included: false },
      { text: "Automation Setup", included: false },
      { text: "Analytics Dashboard", included: false },
      { text: "Social Proof Setup", included: false },
      { text: "Growth Strategy", included: false },
    ],
    highlighted: false,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    name: "Growth",
    tagline: "Launch + Automate",
    price: "₹30k–60k",
    description: "For startups ready to launch with AI-powered tools and automation built in from day one.",
    delivery: "7–10 days",
    features: [
      { text: "Website or App (custom-built)", included: true },
      { text: "Premium UI/UX Design", included: true },
      { text: "Mobile Responsive", included: true },
      { text: "Custom Domain Setup", included: true },
      { text: "AI Chatbot / WhatsApp Bot", included: true },
      { text: "Basic Automation", included: true },
      { text: "Analytics Setup", included: true },
      { text: "Social Proof Setup", included: false },
      { text: "Growth Strategy", included: false },
    ],
    highlighted: false,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    name: "Elite",
    tagline: "Launch + Grow",
    price: "₹60k–1L+",
    description: "The complete package. Build, launch, automate, and grow — everything done for you.",
    delivery: "10–14 days",
    features: [
      { text: "Website or App (custom-built)", included: true },
      { text: "Premium UI/UX Design", included: true },
      { text: "Mobile Responsive", included: true },
      { text: "Custom Domain Setup", included: true },
      { text: "Full SEO (On-page + Off-page)", included: true },
      { text: "AI Tools (Chatbot + Voice Agent)", included: true },
      { text: "Full Automation Suite", included: true },
      { text: "Analytics + Heatmaps", included: true },
      { text: "Social Proof & Landing Pages", included: true },
      { text: "Growth Strategy & Support", included: true },
    ],
    highlighted: true,
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
];

const differentiators = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.42 15.17l-5.24-3.12a.96.96 0 010-1.64l5.24-3.12a.96.96 0 011.44.82v6.24a.96.96 0 01-1.44.82zM14 12h6m-3-3v6" />
      </svg>
    ),
    title: "Done-for-You",
    text: "Not just consulting — we build it all.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Fast Delivery",
    text: "Launch in as little as 5 days.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "AI-Powered Stack",
    text: "Built-in AI tools for smarter business.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: "Founder-Led",
    text: "Direct access to the people building it.",
  },
];

const faqs = [
  {
    q: "What if I'm not sure which plan is right for me?",
    a: "No worries — book a free call and we'll help you pick the right plan based on your idea, goals, and budget.",
  },
  {
    q: "Do I need to be technical?",
    a: "Not at all. We handle everything technical — you just need to share your idea and vision.",
  },
  {
    q: "Can I upgrade my plan later?",
    a: "Absolutely. Start with Starter or Growth, and upgrade to Elite anytime as your needs grow.",
  },
  {
    q: "What's included in the delivery?",
    a: "A fully functional, deployed product with source code, domain setup, and all integrations as per your plan.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes! We offer post-launch support packages. Details will be discussed during your consultation call.",
  },
];

export default function PricingPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-20">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-rose bg-rose/10 border border-rose/20 rounded-full mb-8">
            Pricing
          </span>
        </FadeIn>
        <FadeIn delay={0.2}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[var(--font-heading)] font-bold text-cream leading-tight">
            Simple, transparent{" "}
            <span className="bg-gradient-to-r from-burgundy via-rose to-cream-dark bg-clip-text text-transparent">
              pricing
            </span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.4}>
          <p className="mt-6 text-base sm:text-lg text-text-muted max-w-2xl mx-auto">
            No hidden fees. No surprise charges. Pick a plan, and we&apos;ll
            build your startup.
          </p>
        </FadeIn>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          staggerDelay={0.15}
        >
          {plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <div
                className={`relative p-6 sm:p-8 lg:p-10 rounded-3xl border transition-all duration-500 h-full flex flex-col ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-burgundy/20 via-dark-surface to-dark-surface border-burgundy/50 shadow-[0_0_60px_rgba(128,0,32,0.15)] md:scale-[1.02]"
                    : "bg-dark-surface border-dark-border hover:border-burgundy/30"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFFDD0] bg-gradient-to-r from-burgundy to-rose rounded-full shadow-[0_0_20px_rgba(128,0,32,0.4)] flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose">
                      {plan.icon}
                    </div>
                    <h3 className="text-cream font-[var(--font-heading)] font-bold text-2xl">
                      {plan.name}
                    </h3>
                  </div>
                  <p className="text-rose font-semibold text-sm mb-3">
                    {plan.tagline}
                  </p>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-2">
                  <span className="text-3xl sm:text-4xl font-[var(--font-heading)] font-bold text-cream">
                    {plan.price}
                  </span>
                </div>
                <p className="text-text-muted text-xs mb-8">
                  Delivery: {plan.delivery}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      {feature.included ? (
                        <svg
                          className="w-5 h-5 text-rose shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-5 h-5 text-text-muted/40 shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      )}
                      <span
                        className={
                          feature.included
                            ? "text-cream/90"
                            : "text-text-muted/40 line-through"
                        }
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <GlowButton
                  href="/contact"
                  variant={plan.highlighted ? "primary" : "secondary"}
                  className="w-full justify-center"
                >
                  Book a Call
                </GlowButton>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Differentiators — Equal size cards + hover highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-24">
        <SectionHeading
          badge="What Sets Us Apart"
          title="Why we're different"
        />
        <StaggerContainer className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((item, i) => (
            <StaggerItem key={i}>
              <div className="group p-6 sm:p-8 rounded-2xl bg-dark-surface border border-dark-border hover:border-burgundy/50 hover:bg-burgundy/5 hover:shadow-[0_0_30px_rgba(128,0,32,0.15)] transition-all duration-300 text-center h-full flex flex-col items-center justify-center min-h-[200px]">
                <div className="w-14 h-14 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose mb-4 group-hover:bg-burgundy/20 group-hover:scale-110 transition-all duration-300">
                  {item.icon}
                </div>
                <h4 className="text-cream font-[var(--font-heading)] font-semibold text-base mb-2">
                  {item.title}
                </h4>
                <p className="text-text-muted text-sm">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 mt-24">
        <SectionHeading
          badge="FAQ"
          title="Frequently asked questions"
          description="Got questions? We've got answers."
        />
        <div className="mt-12 space-y-4">
          {faqs.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <details className="group p-5 sm:p-6 rounded-2xl bg-dark-surface border border-dark-border hover:border-burgundy/30 transition-colors cursor-pointer">
                <summary className="flex items-center justify-between text-cream font-[var(--font-heading)] font-semibold text-sm sm:text-base cursor-pointer list-none">
                  {faq.q}
                  <svg
                    className="w-5 h-5 text-text-muted group-open:rotate-180 transition-transform duration-300 shrink-0 ml-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <p className="mt-4 text-text-muted text-sm leading-relaxed">
                  {faq.a}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 mt-12 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-burgundy/15 blur-[120px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-[var(--font-heading)] font-bold text-cream mb-6">
              Still not sure? Let&apos;s talk.
            </h2>
            <p className="text-text-muted text-base sm:text-lg mb-10 max-w-xl mx-auto">
              Book a free 15-minute call and we&apos;ll help you find the
              perfect plan for your startup.
            </p>
            <GlowButton href="/contact" variant="primary">
              Book a Free Call
            </GlowButton>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
