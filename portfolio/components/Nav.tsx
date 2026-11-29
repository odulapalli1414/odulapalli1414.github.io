"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/lib/content";
import { scrollToId } from "@/lib/scenes";
import { openPalette } from "./experience/CommandPalette";

export default function Nav() {
  const mac = useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-ink/90 via-ink/50 to-transparent">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 xl:px-12" aria-label="Main">
        <button type="button" onClick={() => scrollToId("top")} className="font-display text-xl font-bold tracking-tight">
          {profile.firstName}
          <span className="text-amber">.</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openPalette}
            className="flex items-center gap-3 rounded-full border border-line bg-ink/50 py-2 pl-4 pr-2 text-sm text-muted backdrop-blur transition-colors hover:border-text hover:text-text"
          >
            <span>Menu</span>
            <kbd className="hidden rounded-md border border-line px-1.5 py-0.5 font-sans text-xs sm:inline">
              {mac ? "⌘" : "Ctrl"} K
            </kbd>
          </button>
          <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-full bg-text px-4 py-2 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            Email me
          </a>
        </div>
      </nav>
    </header>
  );
}
