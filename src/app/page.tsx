"use client";

import { motion } from "framer-motion";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  GlowButton,
  SectionHeading,
} from "@/components/Motion";

/* ───────────────────── Hero ───────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-burgundy/20 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-rose/15 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-burgundy-light/10 blur-[80px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,253,208,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,253,208,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <FadeIn delay={0.2}>
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-rose bg-rose/10 border border-rose/20 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-rose animate-pulse" />
            Now Accepting New Projects
          </span>
        </FadeIn>

        <FadeIn delay={0.4}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-[var(--font-heading)] font-bold text-cream leading-[1.1] tracking-tight">
            We turn your startup idea{" "}
            <span className="bg-gradient-to-r from-burgundy via-rose to-cream-dark bg-clip-text text-transparent">
              into a real business
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.6}>
          <p className="mt-6 text-base sm:text-lg md:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
            From idea to website, AI tools, and launch — done for you. We help
            you build, automate, and grow your startup fast.
          </p>
        </FadeIn>

        <FadeIn delay={0.8}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlowButton href="/contact" variant="primary">
              Book a Free Call
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </GlowButton>
            <GlowButton href="/services" variant="secondary">
              Explore Services
            </GlowButton>
          </div>
        </FadeIn>

        {/* Trusted by badge */}
        <FadeIn delay={1.0}>
          <div className="mt-16 flex items-center justify-center gap-3 text-text-muted text-sm">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-burgundy to-rose border-2 border-background flex items-center justify-center text-[10px] text-[#FFFDD0] font-bold"
                >
                  {["S", "A", "R", "V"][i]}
                </div>
              ))}
            </div>
            <span>Trusted by early-stage founders</span>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <div className="w-6 h-10 rounded-full border-2 border-dark-border flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-rose"
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────────── What We Do ─────────────────── */
const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Startup Validation",
    description: "We evaluate your idea, identify the market, and validate the concept before building.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Website & App Development",
    description: "Custom-built websites and web apps using modern tech stacks — fast and scalable.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "AI Tools & Automation",
    description: "Chatbots, WhatsApp bots, voice agents — AI tools that automate your business.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "SEO & Launch Support",
    description: "On-page SEO, analytics setup, and launch strategy to get you visible from day one.",
  },
];

function WhatWeDo() {
  return (
    <section className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="What We Do"
          title="Everything you need to launch"
          description="We handle every part of turning your idea into a real, working product."
        />

        <StaggerContainer className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <StaggerItem key={i}>
              <div className="group relative p-6 sm:p-8 rounded-2xl bg-dark-surface border border-dark-border hover:border-burgundy/50 transition-all duration-500 h-full">
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-burgundy/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose mb-6 group-hover:bg-burgundy/20 transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-cream font-[var(--font-heading)] font-semibold text-lg mb-3">
                    {service.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ───────────── How It Works ────────────────── */
const steps = [
  {
    step: "01",
    title: "Share Your Idea",
    description: "Tell us your startup idea, target audience, and goals. We'll handle the rest.",
  },
  {
    step: "02",
    title: "We Plan the Build",
    description: "We create a clear roadmap — tech stack, features, design, and timeline.",
  },
  {
    step: "03",
    title: "Develop + Integrate AI",
    description: "We build your product, integrate AI tools, and set up automation.",
  },
  {
    step: "04",
    title: "You Launch",
    description: "Your startup goes live with everything set up — SEO, analytics, and growth.",
  },
];

function HowItWorks() {
  return (
    <section className="py-20 lg:py-32 relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-burgundy/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="How It Works"
          title="From idea to launch in 4 steps"
          description="Our streamlined process gets your startup live in as little as 5 days."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-burgundy via-rose to-cream-dark opacity-20" />

          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <div className="relative text-center lg:text-left">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-burgundy to-rose text-[#FFFDD0] font-[var(--font-heading)] font-bold text-lg mb-6 relative z-10">
                  {step.step}
                </div>
                <h3 className="text-cream font-[var(--font-heading)] font-semibold text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Packages Preview ──────────────── */
const packages = [
  {
    name: "Starter",
    tagline: "Get Online",
    price: "₹15k–30k",
    features: ["Website/App (custom)", "Basic UI/UX", "5–7 days delivery"],
    highlighted: false,
  },
  {
    name: "Growth",
    tagline: "Launch + Automate",
    price: "₹30k–60k",
    features: [
      "Website/App",
      "AI Tool (chatbot / WhatsApp bot)",
      "Basic automation",
      "7–10 days delivery",
    ],
    highlighted: false,
  },
  {
    name: "Elite",
    tagline: "Launch + Grow",
    price: "₹60k–1L+",
    features: [
      "Everything in Growth",
      "SEO (on-page + off-page)",
      "Social proof setup",
      "Analytics dashboard",
      "10–14 days delivery",
    ],
    highlighted: true,
  },
];

function PackagesPreview() {
  return (
    <section className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-burgundy/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <SectionHeading
          badge="Packages"
          title="Choose your build plan"
          description="Transparent pricing. Clear deliverables. No surprises."
        />

        <StaggerContainer
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          staggerDelay={0.15}
        >
          {packages.map((pkg, i) => (
            <StaggerItem key={i}>
              <div
                className={`relative p-6 sm:p-8 rounded-2xl border transition-all duration-500 h-full flex flex-col ${
                  pkg.highlighted
                    ? "bg-gradient-to-b from-burgundy/20 to-dark-surface border-burgundy/50 shadow-[0_0_40px_rgba(128,0,32,0.15)]"
                    : "bg-dark-surface border-dark-border hover:border-burgundy/30"
                }`}
              >
                {pkg.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFDD0] bg-gradient-to-r from-burgundy to-rose rounded-full flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    Recommended
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="text-cream font-[var(--font-heading)] font-bold text-2xl">
                    {pkg.name}
                  </h3>
                  <p className="text-rose text-sm font-medium mt-1">{pkg.tagline}</p>
                </div>

                <div className="mb-8">
                  <span className="text-3xl font-[var(--font-heading)] font-bold text-cream">
                    {pkg.price}
                  </span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-text-muted text-sm">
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
                      {feature}
                    </li>
                  ))}
                </ul>

                <GlowButton
                  href="/contact"
                  variant={pkg.highlighted ? "primary" : "secondary"}
                  className="w-full justify-center text-sm"
                >
                  Get Started
                </GlowButton>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.4}>
          <div className="mt-10 text-center">
            <a
              href="/pricing"
              className="text-rose hover:text-cream text-sm font-medium transition-colors inline-flex items-center gap-1"
            >
              View full pricing details
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─────────── Why Choose Us ────────────────── */
const reasons = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.42 15.17l-5.24-3.12a.96.96 0 010-1.64l5.24-3.12a.96.96 0 011.44.82v6.24a.96.96 0 01-1.44.82zM14 12h6m-3-3v6" />
      </svg>
    ),
    title: "We Don't Teach — We Build With You",
    description: "No courses. No vague advice. We build your startup alongside you.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Fast Execution",
    description: "Launch in as little as 5 days. We move fast without cutting corners.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "Clear Deliverables",
    description: "You know exactly what you're getting — no fluff, no hidden costs.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Focused on Outcomes",
    description: "We don't just ship code. We help you get users, leads, and growth.",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="Why Us"
          title="Why founders choose BuildElite"
          description="We're not another agency. We're your startup co-builders."
        />

        <StaggerContainer className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {reasons.map((reason, i) => (
            <StaggerItem key={i}>
              <div className="group flex gap-5 p-6 sm:p-8 rounded-2xl bg-dark-surface border border-dark-border hover:border-burgundy/50 hover:bg-burgundy/5 hover:shadow-[0_0_30px_rgba(128,0,32,0.1)] transition-all duration-500 h-full">
                <div className="w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose shrink-0 group-hover:bg-burgundy/20 group-hover:scale-110 transition-all duration-300">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-cream font-[var(--font-heading)] font-semibold text-lg mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ────────── Final CTA ──────────────────── */
function FinalCTA() {
  return (
    <section className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-burgundy/15 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[var(--font-heading)] font-bold text-cream leading-tight">
            Have an idea?{" "}
            <span className="bg-gradient-to-r from-burgundy via-rose to-cream-dark bg-clip-text text-transparent">
              Let&apos;s build it.
            </span>
          </h2>
          <p className="mt-6 text-text-muted text-base sm:text-lg max-w-xl mx-auto">
            Book a free call and let&apos;s talk about turning your startup
            idea into reality — no commitment, just a conversation.
          </p>
          <div className="mt-10">
            <GlowButton href="/contact" variant="primary">
              Book a Free Call
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </GlowButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ────────── Page ──────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <HowItWorks />
      <PackagesPreview />
      <WhyChooseUs />
      <FinalCTA />
    </>
  );
}
