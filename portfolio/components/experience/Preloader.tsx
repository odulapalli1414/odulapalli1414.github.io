"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { store } from "@/lib/scenes";

const DURATION = 1500;

export default function Preloader({ reduced }: { reduced: boolean }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) {
      store.introStart = performance.now();
      return;
    }
    store.lenis?.stop();
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setDone(true);
          store.introStart = performance.now();
          store.lenis?.start();
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <AnimatePresence>
      {!done && !reduced && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 sm:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <p className="font-display text-lg font-semibold">Odulapalli Hitesh</p>
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-xs text-sm text-muted">Assembling 16,000 particles into a portfolio</p>
            <p className="font-display text-[clamp(5rem,18vw,14rem)] font-bold leading-none tracking-[-0.05em] tabular-nums">
              {count}
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1 bg-ink-3">
            <div className="h-full bg-amber" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
