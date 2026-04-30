"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
  once?: boolean;
}

export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-80px" });

  const directionOffset = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        ...directionOffset[direction],
      }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...directionOffset[direction] }
      }
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GlowButton({
  children,
  href,
  className = "",
  variant = "primary",
}: {
  children: ReactNode;
  href: string;
  className?: string;
  variant?: "primary" | "secondary";
}) {
  const baseClasses =
    variant === "primary"
      ? "bg-gradient-to-r from-burgundy to-burgundy-light text-cream hover:shadow-[0_0_30px_rgba(128,0,32,0.5)] hover:scale-105"
      : "bg-transparent border-2 border-dark-border text-cream hover:border-burgundy hover:shadow-[0_0_20px_rgba(128,0,32,0.3)] hover:scale-105";

  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-300 ${baseClasses} ${className}`}
    >
      {children}
    </motion.a>
  );
}

export function SectionHeading({
  badge,
  title,
  description,
  center = true,
}: {
  badge?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <FadeIn className={center ? "text-center" : ""}>
      {badge && (
        <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose bg-rose/10 border border-rose/20 rounded-full mb-6">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[var(--font-heading)] font-bold text-cream leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </FadeIn>
  );
}
