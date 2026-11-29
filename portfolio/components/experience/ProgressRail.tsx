"use client";

import { useEffect, useState } from "react";
import { scenes, scrollToId, store } from "@/lib/scenes";

/** Vertical map of the page on the right edge; shows where you are and jumps to any scene. */
export default function ProgressRail() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    let last = -1;
    const loop = () => {
      const a = Math.round(store.scene);
      if (a !== last) {
        last = a;
        setActive(a);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <nav aria-label="Page sections" className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col items-end gap-3.5">
        {scenes.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => scrollToId(s.id)}
                aria-current={on ? "true" : undefined}
                className="group flex items-center gap-3"
              >
                <span
                  className={`text-xs transition-all duration-300 ${
                    on ? "translate-x-0 text-text opacity-100" : "translate-x-2 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`block h-px transition-all duration-300 ${on ? "w-8 bg-amber" : "w-3 bg-muted/60 group-hover:w-5"}`}
                />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
