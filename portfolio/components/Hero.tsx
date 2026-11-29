"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/lib/content";
import { scrollToId, store } from "@/lib/scenes";

const ease = [0.2, 0.8, 0.2, 1] as const;

export default function Hero() {
  // Waits for the loading screen to clear before the copy arrives
  const d = 2.1;
  const found = useFoundName();
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end pt-[44svh] md:pt-0">
      <p className="pointer-events-none absolute inset-x-0 top-[35svh] text-center text-sm text-muted md:top-[17%]">
        <motion.span
          className="inline-block"
          initial={{ opacity: 0, y: 0 }}
          animate={found ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
          transition={found ? { delay: 1.2, duration: 0.8 } : { delay: d + 1.2, duration: 1 }}
        >
          <span className="hidden [@media(pointer:fine)]:inline">Move your cursor through the name</span>
          <span className="[@media(pointer:fine)]:hidden">Drag your finger across the name</span>
        </motion.span>
      </p>

      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-10 sm:px-8 md:grid-cols-2 md:items-end md:pb-14 xl:px-12">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d, duration: 0.8, ease }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-ink/50 px-3 py-1.5 text-sm backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7fe0b4] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7fe0b4]" />
            </span>
            Open to new roles
          </motion.p>
          <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.4rem)] font-bold leading-[0.95] tracking-[-0.035em]">
            {["Odulapalli Hitesh", profile.role].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 1 ? "text-muted" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: d + 0.1 + i * 0.12, duration: 1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: d + 0.4, duration: 0.9, ease }}
          className="md:justify-self-end"
        >
          <p className="max-w-[30rem] text-base leading-relaxed text-text/80 sm:text-lg">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToId("experience")}
              className="rounded-full bg-amber px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              See my work
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-line bg-ink/50 px-6 py-3 font-medium backdrop-blur transition-colors hover:border-text"
            >
              Email me
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d + 1, duration: 1 }}
        className="mx-auto mb-6 hidden h-12 w-px overflow-hidden bg-line md:block"
      >
        <span className="block h-1/2 w-full animate-[scrollcue_1.8s_ease-in-out_infinite] bg-amber" />
      </motion.div>
    </section>
  );
}

/**
 * True once the visitor has moved their cursor through the particle name,
 * so the hint above it can fade away after it has done its job.
 */
function useFoundName() {
  const [found, setFound] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      const { x, y, active, demo } = store.pointer;
      // The name sits roughly in this band of the screen while the intro scene is showing
      const phone = window.innerWidth < 768;
      const inBand = phone ? Math.abs(x) < 0.95 && y > 0.3 && y < 0.62 : Math.abs(x) < 0.8 && y > -0.02 && y < 0.52;
      if (active && !demo && store.introStart >= 0 && store.scene < 0.3 && inBand) {
        setFound(true);
        return;
      }
      raf = requestAnimationFrame(check);
    };
    raf = requestAnimationFrame(check);
    return () => cancelAnimationFrame(raf);
  }, []);
  return found;
}
