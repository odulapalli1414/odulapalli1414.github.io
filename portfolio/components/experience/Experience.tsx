"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { computeScene, store } from "@/lib/scenes";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import ProgressRail from "./ProgressRail";
import CommandPalette from "./CommandPalette";

const ParticleField = dynamic(() => import("./ParticleField"), { ssr: false });

/** Everything that lives outside the page flow: the 3D field, smooth scroll, cursor and overlays. */
export default function Experience() {
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const lenis = mq.matches ? null : new Lenis({ autoRaf: true, lerp: 0.09, anchors: true });
    store.lenis = lenis;
    // Hold the page still while the loading intro plays
    if (lenis && store.introStart < 0) lenis.stop();

    const update = () => {
      store.scene = computeScene();
    };
    update();
    lenis?.on("scroll", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    const setPointer = (cx: number, cy: number) => {
      store.pointer.x = (cx / window.innerWidth) * 2 - 1;
      store.pointer.y = -(cy / window.innerHeight) * 2 + 1;
      store.pointer.active = true;
      store.pointer.demo = false;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setPointer(e.clientX, e.clientY);
    };
    const onLeave = (e: PointerEvent) => {
      // Touch ends are handled by onTouchEnd; only a mouse leaving the window should stop the effect
      if (e.pointerType === "mouse") store.pointer.active = false;
    };
    // Touch: a finger on the screen (including while scrolling) pushes particles like a cursor
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) setPointer(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      store.pointer.active = false;
      store.pointer.x = 0;
      store.pointer.y = 0;
    };
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("touchcancel", onTouchEnd);

    // On touch screens, sweep an invisible "finger" across the name once after the intro,
    // so visitors see the effect even before they touch anything
    let sweepRaf = 0;
    let sweepWait = 0;
    if (window.matchMedia("(pointer: coarse)").matches && !mq.matches) {
      const waitForIntro = () => {
        if (store.introStart < 0) {
          sweepWait = window.setTimeout(waitForIntro, 200);
          return;
        }
        const startAt = store.introStart + 2900;
        const duration = 1700;
        const step = (now: number) => {
          if (now < startAt) {
            sweepRaf = requestAnimationFrame(step);
            return;
          }
          // Stop if the visitor has already scrolled away or touched the screen
          if (store.scene > 0.3 || (store.pointer.active && !store.pointer.demo)) return;
          const t = Math.min(1, (now - startAt) / duration);
          store.pointer.x = -1.1 + t * 2.2;
          store.pointer.y = 0.46 + Math.sin(t * Math.PI * 2) * 0.03;
          store.pointer.active = t < 1;
          store.pointer.demo = t < 1;
          if (t < 1) sweepRaf = requestAnimationFrame(step);
          else {
            store.pointer.x = 0;
            store.pointer.y = 0;
          }
        };
        sweepRaf = requestAnimationFrame(step);
      };
      waitForIntro();
    }
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      lenis?.destroy();
      store.lenis = null;
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      cancelAnimationFrame(sweepRaf);
      clearTimeout(sweepWait);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <ParticleField reduced={reduced} />
      <Preloader reduced={reduced} />
      <Cursor />
      <ProgressRail />
      <CommandPalette />
    </>
  );
}
