"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/lib/content";
import { scenes, scrollToId, store } from "@/lib/scenes";

type Item = { id: string; label: string; hint: string; run: () => void };

export function openPalette() {
  window.dispatchEvent(new Event("palette:open"));
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  // Keep the highlighted command visible when moving through the list with the arrow keys
  useEffect(() => {
    list.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const items = useMemo<Item[]>(
    () => [
      ...scenes.map((s) => ({ id: s.id, label: `Go to ${s.label}`, hint: "Section", run: () => scrollToId(s.id) })),
      {
        id: "copy",
        label: "Copy email address",
        hint: profile.email,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setToast("Email copied");
        },
      },
      { id: "mail", label: "Write me an email", hint: "Opens your mail app", run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: "gh", label: "Open GitHub", hint: profile.githubHandle, run: () => window.open(profile.github, "_blank", "noopener") },
      { id: "li", label: "Open LinkedIn", hint: "odulapalli-hitesh", run: () => window.open(profile.linkedin, "_blank", "noopener") },
      ...(profile.resume
        ? [{ id: "cv", label: "Download resume", hint: "PDF", run: () => window.open(profile.resume, "_blank", "noopener") }]
        : []),
    ],
    []
  );

  const filtered = items.filter((i) => (i.label + i.hint).toLowerCase().includes(query.toLowerCase()));

  const show = (next: boolean) => {
    if (next) {
      setQuery("");
      setIndex(0);
    }
    setOpen(next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) {
            setQuery("");
            setIndex(0);
          }
          return !o;
        });
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => show(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      store.lenis?.stop();
      setTimeout(() => input.current?.focus(), 30);
    } else store.lenis?.start();
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const choose = (item?: Item) => {
    if (!item) return;
    setOpen(false);
    setTimeout(item.run, 60);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-start justify-center bg-ink/60 px-4 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={{ y: -12, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -12, scale: 0.98 }}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-ink-2/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
            >
              <input
                ref={input}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setIndex((i) => Math.min(filtered.length - 1, i + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setIndex((i) => Math.max(0, i - 1));
                  } else if (e.key === "Enter") choose(filtered[index]);
                }}
                placeholder="Jump to a section or contact me"
                aria-label="Search commands"
                className="w-full border-b border-line bg-transparent px-5 py-4 text-lg text-text placeholder:text-muted focus:outline-none focus-visible:outline-none"
              />
              <ul ref={list} className="max-h-[50vh] overflow-y-auto p-2" role="listbox" data-lenis-prevent>
                {filtered.length === 0 && <li className="px-3 py-6 text-center text-muted">No matches. Try “contact” or “work”.</li>}
                {filtered.map((item, i) => (
                  <li key={item.id} role="option" aria-selected={i === index} data-index={i}>
                    <button
                      type="button"
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => choose(item)}
                      className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left ${
                        i === index ? "bg-ink-3 text-text" : "text-text/80"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="truncate text-sm text-muted">{item.hint}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="border-t border-line px-5 py-2.5 text-xs text-muted">Use the arrow keys and Enter. Esc closes.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 left-1/2 z-[85] -translate-x-1/2 rounded-full bg-text px-4 py-2 text-sm font-medium text-ink"
          >
            {toast}
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}
