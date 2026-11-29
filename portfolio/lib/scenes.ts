import type Lenis from "lenis";

// One entry per scroll scene, in page order. `id` matches the section's id.
export const scenes = [
  { id: "top", label: "Intro" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "publication", label: "Publication" },
  { id: "community", label: "Community" },
  { id: "terminal", label: "Terminal" },
  { id: "contact", label: "Contact" },
] as const;

// Where the particle shape sits for each scene: world-space offset and scale.
// Shapes: name, laptop, vector database, gears, graduation cap, brain, globe, </>, @
export const desktopPlacement = [
  { x: 0, y: 0.85, s: 1 },
  { x: 3.3, y: 0, s: 0.82 },
  { x: 3.7, y: 0, s: 0.66 },
  { x: -3.3, y: 0, s: 0.92 },
  { x: 3.3, y: 0.1, s: 0.95 },
  { x: -3.3, y: 0.1, s: 0.9 },
  { x: 3.3, y: 0, s: 0.85 },
  { x: -3.3, y: 0, s: 1 },
  { x: 3.2, y: 0, s: 1 },
];

export const mobilePlacement = [{ x: 0, y: 1.9, s: 0.34 }, ...Array.from({ length: 8 }, () => ({ x: 0, y: 2.1, s: 0.5 }))];

/** Shared, mutable state read inside animation frames (kept out of React to avoid re-renders). */
export const store = {
  scene: 0,
  // `demo` is true while the automatic touch-screen sweep is driving the pointer
  pointer: { x: 0, y: 0, active: false, demo: false },
  introStart: -1,
  lenis: null as Lenis | null,
};

/** Map the scroll position to a scene value: whole numbers while inside a section, fractional while crossing a boundary. */
export function computeScene(): number {
  const els = scenes.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
  if (!els.length) return 0;
  const vh = window.innerHeight;
  const center = vh * 0.5;
  const zone = vh * 0.38;
  let idx = 0;
  for (let i = 0; i < els.length; i++) {
    if (els[i].getBoundingClientRect().top <= center) idx = i;
  }
  // Near the next boundary, blend towards the next scene
  if (idx < els.length - 1) {
    const b = els[idx + 1].getBoundingClientRect().top;
    if (b - center < zone) return idx + 0.5 - (b - center) / (2 * zone);
  }
  // Just past this section's start, still finishing the blend from the previous one
  if (idx > 0) {
    const b = els[idx].getBoundingClientRect().top;
    if (center - b < zone) return idx - 0.5 + (center - b) / (2 * zone);
  }
  return idx;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (store.lenis) store.lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView({ behavior: "smooth" });
}
