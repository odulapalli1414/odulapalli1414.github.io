"use client";

import { useState } from "react";
import { profile } from "@/lib/content";
import { Kicker, Reveal } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const links = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
    ...(profile.resume ? [{ label: "Resume (PDF)", href: profile.resume }] : []),
  ];

  const copy = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="relative flex min-h-screen flex-col justify-between pt-28">
      <div className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8 xl:px-12">
        <div className="flex min-h-[70vh] flex-col justify-center lg:w-[55%]">
          <Reveal>
            <Kicker>Contact</Kicker>
            <h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.05em]">
              Let&apos;s build something together.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="break-all font-display text-xl font-semibold text-amber underline decoration-amber/40 underline-offset-8 transition-colors hover:decoration-amber sm:text-3xl"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-text"
                aria-live="polite"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-line bg-ink/50 px-5 py-2.5 backdrop-blur transition-colors hover:border-text"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <footer className="mx-auto flex w-full max-w-7xl flex-wrap justify-between gap-4 border-t border-line px-5 py-6 text-sm text-muted sm:px-8 xl:px-12">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built from scratch with Next.js, Three.js and custom GLSL shaders</p>
      </footer>
    </section>
  );
}
