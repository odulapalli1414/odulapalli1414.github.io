"use client";

import { useEffect, useRef } from "react";

/** A dot that tracks the mouse exactly and a ring that trails it, growing over anything clickable. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("custom-cursor");

    const pos = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let hover = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const t = e.target as HTMLElement | null;
      hover = !!t?.closest("a, button, [role='radio'], input, [data-cursor='hover']");
    };
    const onDown = () => ring.current?.classList.add("scale-75");
    const onUp = () => ring.current?.classList.remove("scale-75");

    const loop = () => {
      trail.x += (pos.x - trail.x) * 0.18;
      trail.y += (pos.y - trail.y) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) {
        const size = hover ? 64 : 34;
        ring.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
        ring.current.style.width = `${size}px`;
        ring.current.style.height = `${size}px`;
        ring.current.style.backgroundColor = hover ? "rgba(255,181,71,0.12)" : "transparent";
        ring.current.style.borderColor = hover ? "#ffb547" : "rgba(233,236,248,0.45)";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden [@media(pointer:fine)]:block" aria-hidden>
      <div ref={ring} className="absolute left-0 top-0 rounded-full border transition-[width,height,background-color,border-color,scale] duration-200" style={{ translate: "-50% -50%" }} />
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-amber" style={{ translate: "-50% -50%" }} />
    </div>
  );
}
