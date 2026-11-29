"use client";

import { useEffect, useRef, useState } from "react";
import { about, community, education, experience, profile, publication, skills } from "@/lib/content";
import { Kicker, Reveal, Scene } from "./ui";

type Line = { kind: "in" | "out" | "accent"; text: string };

const PROMPT = "hitesh@portfolio:~$";

const commands: Record<string, () => Line[]> = {
  help: () => [
    { kind: "out", text: "Available commands:" },
    { kind: "out", text: "  whoami       who I am" },
    { kind: "out", text: "  experience   what I've built at work, in numbers" },
    { kind: "out", text: "  skills       languages, frameworks and tools" },
    { kind: "out", text: "  education    degrees and scores" },
    { kind: "out", text: "  publication  my research paper" },
    { kind: "out", text: "  community    outreach I've taken part in" },
    { kind: "out", text: "  contact      how to reach me" },
    { kind: "out", text: "  github       open my GitHub" },
    { kind: "out", text: "  linkedin     open my LinkedIn" },
    { kind: "out", text: "  clear        clear the screen" },
  ],
  whoami: () => [
    { kind: "accent", text: `${profile.name}, ${profile.role}` },
    { kind: "out", text: about.facts.map((f) => `${f.label}: ${f.value}`).join("\n") },
  ],
  experience: () => [
    { kind: "accent", text: `${experience.role} at ${experience.company}, ${experience.period}` },
    ...experience.metrics.map((m) => ({ kind: "out" as const, text: `  ${m.value.padEnd(8)} ${m.label}` })),
    { kind: "out", text: `Areas: ${experience.groups.map((g) => g.title).join(", ")}` },
  ],
  skills: () => skills.map((g) => ({ kind: "out" as const, text: `${g.group}: ${g.items.join(", ")}` })),
  education: () => [
    ...education.schools.map((s) => ({ kind: "out" as const, text: `${s.period}  ${s.school}, ${s.detail} (${s.score})` })),
    ...education.certifications.map((c) => ({ kind: "accent" as const, text: `Certified: ${c.name} (${c.issuer})` })),
  ],
  publication: () => [
    { kind: "accent", text: publication.title },
    { kind: "out", text: `${publication.venue}, ${publication.date}` },
    { kind: "out", text: `code: ${publication.code}` },
  ],
  community: () => community.map((c) => ({ kind: "out" as const, text: `${c.title} (${c.org}, ${c.date})` })),
  contact: () => [
    { kind: "out", text: `email     ${profile.email}` },
    { kind: "out", text: `linkedin  ${profile.linkedin}` },
    { kind: "out", text: `github    ${profile.github}` },
  ],
  github: () => {
    window.open(profile.github, "_blank", "noopener");
    return [{ kind: "out", text: "Opening GitHub in a new tab…" }];
  },
  linkedin: () => {
    window.open(profile.linkedin, "_blank", "noopener");
    return [{ kind: "out", text: "Opening LinkedIn in a new tab…" }];
  },
  "sudo hire hitesh": () => [
    { kind: "accent", text: "Permission granted." },
    { kind: "out", text: `Next step: email ${profile.email}` },
  ],
};

const suggestions = ["whoami", "experience", "skills", "publication", "contact"];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "Welcome. Type `help` to see what I can tell you, or tap a command below." },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHistory((h) => [cmd, ...h]);
    setHIndex(-1);
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    const out = commands[cmd]?.() ?? [{ kind: "out" as const, text: `command not found: ${cmd}. Type \`help\` for the list.` }];
    setLines((l) => [...l, { kind: "in", text: cmd }, ...out]);
  };

  return (
    <Scene id="terminal" side="right">
      <Reveal>
        <Kicker>For the engineers</Kicker>
        <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">
          Prefer a terminal? Ask me anything here.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div
          className="mt-10 overflow-hidden rounded-2xl border border-line bg-[#0a0f27]/90 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl"
          onClick={() => input.current?.focus()}
        >
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff7a59]" />
            <span className="h-3 w-3 rounded-full bg-amber" />
            <span className="h-3 w-3 rounded-full bg-[#7fe0b4]" />
            <span className="ml-3 text-xs text-muted">zsh, 80×24</span>
          </div>
          <div
            ref={screen}
            data-lenis-prevent
            className="h-72 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:text-sm"
            aria-live="polite"
          >
            {lines.map((l, i) => (
              <pre
                key={i}
                className={`whitespace-pre-wrap break-words font-mono ${
                  l.kind === "in" ? "text-text" : l.kind === "accent" ? "text-amber" : "text-text/65"
                }`}
              >
                {l.kind === "in" ? (
                  <>
                    <span className="text-[#7fe0b4]">{PROMPT}</span> {l.text}
                  </>
                ) : (
                  l.text
                )}
              </pre>
            ))}
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                run(value);
                setValue("");
              }}
            >
              <label htmlFor="term-input" className="shrink-0 text-[#7fe0b4]">
                {PROMPT}
              </label>
              <input
                id="term-input"
                ref={input}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowUp" && history.length) {
                    e.preventDefault();
                    const n = Math.min(history.length - 1, hIndex + 1);
                    setHIndex(n);
                    setValue(history[n]);
                  } else if (e.key === "ArrowDown") {
                    e.preventDefault();
                    const n = hIndex - 1;
                    setHIndex(Math.max(-1, n));
                    setValue(n >= 0 ? history[n] : "");
                  }
                }}
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent font-mono text-text caret-amber focus:outline-none focus-visible:outline-none"
              />
            </form>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => run(s)}
                className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-text/80 transition-colors hover:border-amber hover:text-amber"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </Scene>
  );
}
