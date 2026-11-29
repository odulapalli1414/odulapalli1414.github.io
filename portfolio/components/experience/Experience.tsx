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

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      store.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      store.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      store.pointer.active = true;
    };
    const onLeave = () => {
      store.pointer.active = false;
    };
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      lenis?.destroy();
      store.lenis = null;
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pointermove", onMove);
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
