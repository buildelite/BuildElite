"use client";

import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  GlowButton,
  SectionHeading,
} from "@/components/Motion";

const servicesSections = [
  {
    id: "startup-build",
    badge: "Core Service",
    title: "Startup Build",
    description:
      "We take your idea and turn it into a real, working product. From custom websites to full web apps — designed, developed, and deployed for you.",
    features: [
      {
        title: "Custom Website/App",
        description: "Built with modern tech (React, Next.js, FastAPI) — not templates.",
      },
      {
        title: "UI/UX Design",
        description: "Clean, premium interfaces designed for conversion.",
      },
      {
        title: "Mobile-Responsive",
        description: "Looks perfect on every screen — phone, tablet, desktop.",
      },
      {
        title: "Deployment & Hosting",
        description: "Live on the internet with a custom domain. Everything set up.",
      },
    ],
    outcomes: [
      "A fully functional product ready for users",
      "Modern tech stack that scales",
      "Delivered in 5–14 days",
    ],
  },
  {
    id: "ai-tools",
    badge: "AI-Powered",
    title: "AI Tools & Automation",
    description:
      "Integrate AI into your business from day one. Chatbots, WhatsApp bots, voice agents, and workflow automation — all custom-built for you.",
    features: [
      {
        title: "AI Chatbot",
        description: "Intelligent chatbot trained on your business to handle customer queries 24/7.",
      },
      {
        title: "WhatsApp Bot",
        description: "Automate customer conversations on WhatsApp with AI-powered responses.",
      },
      {
        title: "Voice Agent",
        description: "AI voice agent for calls, support, and lead qualification.",
      },
      {
        title: "Workflow Automation",
        description: "Automate repetitive tasks — emails, follow-ups, data entry.",
      },
    ],
    outcomes: [
      "24/7 automated customer support",
      "Save 10+ hours/week on manual tasks",
      "Higher lead conversion rates",
    ],
  },
  {
    id: "seo",
    badge: "Growth",
    title: "SEO & Launch Support",
    description:
      "We don't just build — we help you get found. On-page SEO, analytics setup, and a growth strategy to put you on the map from day one.",
    features: [
      {
        title: "On-Page SEO",
        description: "Optimized titles, meta tags, headings, and content structure.",
      },
      {
        title: "Analytics Setup",
        description: "Google Analytics + heatmaps (Clarity) to track visitor behavior.",
      },
      {
        title: "Social Proof",
        description: "Testimonial sections, trust badges, and conversion-optimized layouts.",
      },
      {
        title: "Launch Strategy",
        description: "Step-by-step guide to launch, promote, and get your first users.",
      },
    ],
    outcomes: [
      "Rank on Google from day one",
      "Data-driven decisions from real analytics",
      "A clear path from launch to growth",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 text-center mb-24">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-rose bg-rose/10 border border-rose/20 rounded-full mb-8">
            Our Services
          </span>
        </FadeIn>
        <FadeIn delay={0.2}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-[var(--font-heading)] font-bold text-cream leading-tight">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-burgundy via-rose to-cream-dark bg-clip-text text-transparent">
              build & grow
            </span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.4}>
          <p className="mt-6 text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
            From building your product to automating it with AI and launching
            with SEO — we cover it all.
          </p>
        </FadeIn>
      </section>

      {/* Service Sections */}
      {servicesSections.map((section, idx) => (
        <section
          key={section.id}
          id={section.id}
          className="py-20 lg:py-28 relative"
        >
          {/* Background accent for alternating sections */}
          {idx % 2 === 1 && (
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-burgundy/5 to-transparent pointer-events-none" />
          )}

          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left: Info */}
              <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <FadeIn direction={idx % 2 === 0 ? "right" : "left"}>
                  <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose bg-rose/10 border border-rose/20 rounded-full mb-6">
                    {section.badge}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-[var(--font-heading)] font-bold text-cream mb-4">
                    {section.title}
                  </h2>
                  <p className="text-text-muted text-lg leading-relaxed mb-8">
                    {section.description}
                  </p>

                  {/* Outcomes */}
                  <div className="space-y-3 mb-8">
                    {section.outcomes.map((outcome, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-burgundy/20 flex items-center justify-center shrink-0">
                          <svg className="w-3.5 h-3.5 text-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-cream text-sm font-medium">{outcome}</span>
                      </div>
                    ))}
                  </div>

                  <GlowButton href="/contact" variant="primary">
                    Get Started
                  </GlowButton>
                </FadeIn>
              </div>

              {/* Right: Feature cards */}
              <StaggerContainer
                className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
                staggerDelay={0.1}
              >
                {section.features.map((feature, i) => (
                  <StaggerItem key={i}>
                    <div className="group p-6 rounded-2xl bg-dark-surface border border-dark-border hover:border-burgundy/40 transition-all duration-500 h-full">
                      <div className="w-10 h-10 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose mb-4 group-hover:bg-burgundy/20 transition-colors duration-300 text-lg font-bold">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <h3 className="text-cream font-[var(--font-heading)] font-semibold text-base mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-text-muted text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-burgundy/15 blur-[120px]" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <SectionHeading
            title="Ready to build something great?"
            description="Let's discuss your project and find the right plan for you."
          />
          <FadeIn delay={0.3}>
            <div className="mt-10">
              <GlowButton href="/contact" variant="primary">
                Book a Free Call
              </GlowButton>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
