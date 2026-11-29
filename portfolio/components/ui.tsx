"use client";

import { motion } from "framer-motion";

/** A full-height scroll scene. Content sits on one side so the particle shape owns the other. */
export function Scene({
  id,
  side = "left",
  children,
  className = "",
}: {
  id: string;
  side?: "left" | "right";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative flex min-h-screen items-center py-28 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 xl:px-12">
        <div className={`w-full lg:w-[47%] ${side === "right" ? "lg:ml-auto xl:mr-12" : ""}`}>{children}</div>
      </div>
    </section>
  );
}

/** Lifts content in once, the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Frosted panel so text stays readable over the particles. */
export function Glass({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-line/80 bg-ink/55 p-6 backdrop-blur-xl sm:p-8 ${className}`}>{children}</div>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 text-sm text-amber">{children}</p>;
}
