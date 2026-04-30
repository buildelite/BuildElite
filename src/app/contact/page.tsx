"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn, SectionHeading } from "@/components/Motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    idea: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate form submission — replace with FastAPI endpoint
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // In production:
      // await fetch('https://your-api.com/submit', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      setStatus("sent");
      setFormData({ name: "", email: "", idea: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-16 sm:mb-20">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-rose bg-rose/10 border border-rose/20 rounded-full mb-8">
            Contact Us
          </span>
        </FadeIn>
        <FadeIn delay={0.2}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[var(--font-heading)] font-bold text-cream leading-tight">
            Let&apos;s turn your idea into{" "}
            <span className="bg-gradient-to-r from-burgundy via-rose to-cream-dark bg-clip-text text-transparent">
              reality
            </span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.4}>
          <p className="mt-6 text-base sm:text-lg text-text-muted max-w-2xl mx-auto">
            Fill out the form below or book a call directly. We&apos;ll get
            back to you within 24 hours.
          </p>
        </FadeIn>
      </section>

      {/* Form + Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Form */}
          <FadeIn direction="right">
            <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-dark-surface border border-dark-border">
              <h2 className="text-xl sm:text-2xl font-[var(--font-heading)] font-bold text-cream mb-2">
                Send us your idea
              </h2>
              <p className="text-text-muted text-sm mb-8">
                Tell us what you want to build and we&apos;ll figure out the
                rest.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-cream text-sm font-medium mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="John Doe"
                    className="w-full px-5 py-3.5 rounded-xl bg-background border border-dark-border text-cream placeholder:text-text-muted/50 focus:border-burgundy focus:ring-1 focus:ring-burgundy/50 outline-none transition-all duration-300 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-cream text-sm font-medium mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="john@example.com"
                    className="w-full px-5 py-3.5 rounded-xl bg-background border border-dark-border text-cream placeholder:text-text-muted/50 focus:border-burgundy focus:ring-1 focus:ring-burgundy/50 outline-none transition-all duration-300 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-idea"
                    className="block text-cream text-sm font-medium mb-2"
                  >
                    Your Startup Idea
                  </label>
                  <textarea
                    id="contact-idea"
                    required
                    rows={5}
                    value={formData.idea}
                    onChange={(e) =>
                      setFormData({ ...formData, idea: e.target.value })
                    }
                    placeholder="Tell us about your startup idea, who it's for, and what problem it solves..."
                    className="w-full px-5 py-3.5 rounded-xl bg-background border border-dark-border text-cream placeholder:text-text-muted/50 focus:border-burgundy focus:ring-1 focus:ring-burgundy/50 outline-none transition-all duration-300 text-sm resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "sending" || status === "sent"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-xl font-semibold text-base transition-all duration-300 ${
                    status === "sent"
                      ? "bg-green-600/20 text-green-400 border border-green-500/30"
                      : status === "error"
                      ? "bg-red-600/20 text-red-400 border border-red-500/30"
                      : "bg-gradient-to-r from-burgundy to-burgundy-light text-[#FFFDD0] hover:shadow-[0_0_30px_rgba(128,0,32,0.5)]"
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                  id="contact-submit"
                >
                  {status === "idle" && "Submit"}
                  {status === "sending" && (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="w-5 h-5 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </span>
                  )}
                  {status === "sent" && "✓ Message Sent!"}
                  {status === "error" && "Something went wrong. Try again."}
                </motion.button>
              </form>
            </div>
          </FadeIn>

          {/* Right Side: Contact Info + Calendly */}
          <FadeIn direction="left">
            <div className="space-y-8">
              {/* Quick Contact */}
              <div className="p-6 sm:p-8 rounded-3xl bg-dark-surface border border-dark-border">
                <h3 className="text-xl font-[var(--font-heading)] font-bold text-cream mb-6">
                  Or reach out directly
                </h3>
                <div className="space-y-5">
                  <a
                    href="mailto:buildelite.agency@gmail.com"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose group-hover:bg-burgundy/20 transition-colors">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-text-muted text-xs">Email</p>
                      <p className="text-cream text-sm font-medium group-hover:text-rose transition-colors break-all">
                        buildelite.agency@gmail.com
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-text-muted text-xs">Location</p>
                      <p className="text-cream text-sm font-medium flex items-center gap-2">
                        Remote — India 
                        <span className="text-base" role="img" aria-label="India flag">🇮🇳</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center text-rose">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-text-muted text-xs">Response Time</p>
                      <p className="text-cream text-sm font-medium">
                        Within 24 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Calendly Embed */}
              <div className="p-6 sm:p-8 rounded-3xl bg-dark-surface border border-dark-border">
                <h3 className="text-xl font-[var(--font-heading)] font-bold text-cream mb-2">
                  Book a Free Call
                </h3>
                <p className="text-text-muted text-sm mb-6">
                  Pick a time that works for you — 15 min, no pressure.
                </p>
                <div className="rounded-2xl overflow-hidden bg-background border border-dark-border min-h-[300px] sm:min-h-[400px] flex items-center justify-center">
                  {/* Replace the placeholder below with your actual Calendly embed */}
                  {/* 
                  <iframe
                    src="https://calendly.com/YOUR_CALENDLY_USERNAME"
                    width="100%"
                    height="600"
                    frameBorder="0"
                  /> 
                  */}
                  <div className="text-center p-6 sm:p-8">
                    <div className="w-16 h-16 rounded-full bg-burgundy/20 flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-8 h-8 text-rose"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <p className="text-cream font-[var(--font-heading)] font-semibold text-lg mb-2">
                      Calendly Integration
                    </p>
                    <p className="text-text-muted text-sm mb-6 max-w-xs mx-auto">
                      Replace the placeholder with your Calendly embed URL
                      to enable direct booking.
                    </p>
                    <a
                      href="https://calendly.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-burgundy to-burgundy-light text-[#FFFDD0] text-sm font-semibold rounded-xl hover:shadow-[0_0_25px_rgba(128,0,32,0.5)] transition-all duration-300"
                    >
                      Set Up Calendly
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Map-like CTA */}
      <section className="py-24 mt-12 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-burgundy/15 blur-[120px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <SectionHeading
            title="We respond fast."
            description="Drop us a message and we'll get back to you within 24 hours. No bots, no auto-replies — a real human reads every message."
          />
        </div>
      </section>
    </div>
  );
}
