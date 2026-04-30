"use client";

import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  GlowButton,
  SectionHeading,
} from "@/components/Motion";

const values = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Velocity Without Compromise",
    description: "We move fast without cutting corners. Your startup doesn't wait for months — it launches in days.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Founder-First Approach",
    description: "We treat your idea like our own. Every decision is made with your success in mind.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.42 15.17l-5.24-3.12a.96.96 0 010-1.64l5.24-3.12a.96.96 0 011.44.82v6.24a.96.96 0 01-1.44.82zM14 12h6m-3-3v6" />
      </svg>
    ),
    title: "Build, Don't Advise",
    description: "We don't hand you a PDF strategy deck. We roll up our sleeves and build the thing.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "AI-Native Thinking",
    description: "Every product we build is designed with AI and automation from the ground up.",
  },
];

const stats = [
  { value: "5–14", label: "Days to Launch" },
  { value: "100%", label: "Done-for-You" },
  { value: "AI", label: "Powered Stack" },
  { value: "24/7", label: "Support Ready" },
];

export default function AboutPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-24">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-rose bg-rose/10 border border-rose/20 rounded-full mb-8">
            About BuildElite
          </span>
        </FadeIn>
        <FadeIn delay={0.2}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[var(--font-heading)] font-bold text-cream leading-tight">
            We help people{" "}
            <span className="bg-gradient-to-r from-burgundy via-rose to-cream-dark bg-clip-text text-transparent">
              build startups
            </span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.4}>
          <p className="mt-6 text-base sm:text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
            Not another consulting firm. Not a course seller. We&apos;re builders
            who turn your ideas into real, working products.
          </p>
        </FadeIn>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-24">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <StaggerItem key={i}>
              <div className="p-6 sm:p-8 rounded-2xl bg-dark-surface border border-dark-border text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-[var(--font-heading)] font-bold text-cream mb-2">
                  {stat.value}
                </div>
                <div className="text-text-muted text-xs sm:text-sm">{stat.label}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Story */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-burgundy/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2">
              <FadeIn direction="right">
                <div className="w-full aspect-square rounded-3xl bg-gradient-to-br from-burgundy/30 via-dark-surface to-rose/10 border border-dark-border flex items-center justify-center overflow-hidden relative">
                  {/* Abstract avatar placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-burgundy to-rose opacity-30 blur-2xl" />
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-burgundy to-rose mx-auto mb-4 flex items-center justify-center text-[#FFFDD0] text-3xl font-[var(--font-heading)] font-bold">
                      BE
                    </div>
                    <p className="text-cream font-[var(--font-heading)] font-semibold text-lg">
                      Founder-Led
                    </p>
                    <p className="text-text-muted text-sm mt-1">BuildElite Team</p>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-3">
              <FadeIn direction="left">
                <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose bg-rose/10 border border-rose/20 rounded-full mb-6">
                  Our Story
                </span>
                <h2 className="text-2xl sm:text-3xl font-[var(--font-heading)] font-bold text-cream mb-6">
                  Built by builders, for builders.
                </h2>
                <div className="space-y-4 text-text-muted leading-relaxed text-sm sm:text-base">
                  <p>
                    BuildElite started with a simple observation: there are
                    thousands of brilliant startup ideas out there — but most
                    never see the light of day because founders don&apos;t know
                    where to start.
                  </p>
                  <p>
                    We&apos;ve been in that position. We know what it&apos;s
                    like to have a great idea and not know how to turn it into
                    something real. That&apos;s why we built BuildElite — a
                    done-for-you service that takes founders from idea to
                    launch, fast.
                  </p>
                  <p>
                    We&apos;re not a big corporate agency. We&apos;re a small,
                    founder-led team that builds with the same passion and
                    urgency as if it were our own startup. Every project gets
                    our full attention, and every founder gets direct access
                    to the people building their product.
                  </p>
                  <p className="text-cream font-medium">
                    Our mission is simple: help more people build startups
                    that actually launch.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="Our Values"
            title="What we believe in"
            description="These principles guide everything we build."
          />

          <StaggerContainer className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <StaggerItem key={i}>
                <div className="group flex gap-4 sm:gap-5 p-6 sm:p-8 rounded-2xl bg-dark-surface border border-dark-border hover:border-burgundy/40 transition-all duration-500">
                  <div className="w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose shrink-0 group-hover:bg-burgundy/20 group-hover:scale-110 transition-all duration-300">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-cream font-[var(--font-heading)] font-semibold text-base sm:text-lg mb-2">
                      {value.title}
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-burgundy/15 blur-[120px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-[var(--font-heading)] font-bold text-cream mb-6">
              Let&apos;s build your startup{" "}
              <span className="bg-gradient-to-r from-burgundy via-rose to-cream-dark bg-clip-text text-transparent">
                together
              </span>
            </h2>
            <p className="text-text-muted text-base sm:text-lg mb-10 max-w-xl mx-auto">
              Book a free call and tell us about your idea. No pitch, no
              pressure — just a conversation between builders.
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
