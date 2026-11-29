"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { connectorSources, type ConnectorSource } from "@/lib/content";

function Panel({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-3xl border border-line/80 bg-ink/60 p-5 backdrop-blur-xl sm:p-6">
      {children}
      <figcaption className="mt-5 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

/* ---------- 1. Connector studio ---------- */

type TestState = "idle" | "testing" | "ok";

export function ConnectorDemo() {
  const [source, setSource] = useState<ConnectorSource>(connectorSources[0]);
  const [test, setTest] = useState<TestState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const pick = (s: ConnectorSource) => {
    clearTimeout(timer.current);
    setSource(s);
    setTest("idle");
  };

  const runTest = () => {
    setTest("testing");
    timer.current = setTimeout(() => setTest("ok"), 1100);
  };

  return (
    <Panel caption="A simplified, working version of the flow. Pick a source and test the connection.">
      <p className="text-sm text-muted">Choose a source</p>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Connector source">
        {connectorSources.map((s) => {
          const on = s.id === source.id;
          return (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => pick(s)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                on ? "border-amber bg-amber text-ink" : "border-line text-text hover:border-muted"
              }`}
            >
              {s.name}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={source.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-xl border border-line bg-ink-2/80 p-4 sm:p-5"
        >
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full" style={{ background: source.color }} aria-hidden />
            <p className="font-display text-lg font-semibold">New {source.name} connector</p>
            <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-xs text-muted">{source.kind}</span>
          </div>

          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-lg bg-ink-2 px-3 py-2.5">
              <dt className="text-muted">Sign in with</dt>
              <dd className="mt-0.5">{source.auth}</dd>
            </div>
            <div className="rounded-lg bg-ink-2 px-3 py-2.5">
              <dt className="text-muted">Pulls</dt>
              <dd className="mt-0.5">{source.pulls}</dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={runTest}
              disabled={test === "testing"}
              className="rounded-full bg-text px-4 py-2 text-sm font-medium text-ink transition-opacity disabled:opacity-60"
            >
              {test === "testing" ? "Testing…" : "Test connection"}
            </button>
            <p className="text-sm" role="status" aria-live="polite">
              {test === "ok" && <span className="text-[#7fe0b4]">Connected. Ready to send to AI analysis.</span>}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </Panel>
  );
}

/* ---------- 2. Monolith to microservices ---------- */

const services = [
  { id: "content", name: "Content factory" },
  { id: "agents", name: "Agent deployment" },
  { id: "platform", name: "Platform API" },
];

function LoadBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="mt-3">
      <div className="h-1.5 overflow-hidden rounded-full bg-ink-3" role="img" aria-label={`${label} load: ${value}%`}>
        <motion.div
          className="h-full rounded-full"
          initial={false}
          animate={{ width: `${value}%`, backgroundColor: value > 80 ? "#ff7a59" : "#8fd3ff" }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </div>
  );
}

export function ServicesDemo() {
  const [split, setSplit] = useState(false);

  return (
    <Panel caption="An illustration of the idea, not production metrics. Toggle to compare.">
      <div className="inline-flex rounded-full border border-line p-1 text-sm" role="group" aria-label="Architecture">
        {[
          { v: false, label: "One Flask server" },
          { v: true, label: "Microservices" },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={split === o.v}
            onClick={() => setSplit(o.v)}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors ${
              split === o.v ? "bg-text text-ink" : "text-muted hover:text-text"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-stretch gap-4">
        <div className="flex w-16 shrink-0 flex-col items-center justify-center gap-2 text-xs text-muted">
          <span>Requests</span>
          <div className="relative h-24 w-px bg-line">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-amber"
                style={{ offsetPath: "path('M0 0 L0 96')", animation: `travel 1.6s ${i * 0.5}s linear infinite` }}
              />
            ))}
          </div>
        </div>

        <LayoutGroup>
          <div className={`grid flex-1 gap-3 ${split ? "sm:grid-cols-3" : "grid-cols-1"}`}>
            {split ? (
              services.map((s, i) => (
                <motion.div
                  layout
                  key={s.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-xl border border-line bg-ink p-4"
                >
                  <p className="font-medium">{s.name}</p>
                  <p className="mt-1 text-xs text-muted">FastAPI · own deployment</p>
                  <LoadBar value={[38, 46, 32][i]} label={s.name} />
                </motion.div>
              ))
            ) : (
              <motion.div layout key="mono" className="rounded-xl border border-line bg-ink p-4">
                <p className="font-medium">Flask app</p>
                <p className="mt-1 text-xs text-muted">Every feature shares one deployment</p>
                <ul className="mt-3 flex flex-wrap gap-2 text-xs">
                  {services.map((s) => (
                    <li key={s.id} className="rounded-md bg-ink-3 px-2 py-1">
                      {s.name}
                    </li>
                  ))}
                </ul>
                <LoadBar value={92} label="Flask app" />
              </motion.div>
            )}
          </div>
        </LayoutGroup>
      </div>
    </Panel>
  );
}

/* ---------- 3. Reporting agent ---------- */

const agentSteps = [
  { title: "Gather inputs", detail: "Collects the data each review needs" },
  { title: "Draft the pre-review report", detail: "LLM writes it in the expected format" },
  { title: "Review takes place", detail: "Analysts run the review as usual" },
  { title: "Write the post-review report", detail: "Agent produces the follow-up report" },
];

export function AgentDemo() {
  const [step, setStep] = useState(-1);
  const running = step >= 0 && step < agentSteps.length;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [step, running]);

  return (
    <Panel caption="The agent's flow, simplified. Client details are confidential.">
      <ol className="relative space-y-1">
        {agentSteps.map((s, i) => {
          const done = step > i;
          const active = step === i;
          return (
            <li key={s.title} className="flex gap-4 rounded-xl p-3">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-display text-sm font-semibold transition-colors duration-300 ${
                  done
                    ? "border-[#7fe0b4] bg-[#7fe0b4] text-ink"
                    : active
                      ? "border-amber text-amber"
                      : "border-line text-muted"
                }`}
              >
                {done ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <div>
                <p className={`font-medium transition-colors ${done || active ? "text-text" : "text-muted"}`}>{s.title}</p>
                <p className="text-sm text-muted">{s.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={() => setStep(0)}
          disabled={running}
          className="rounded-full bg-text px-4 py-2 text-sm font-medium text-ink transition-opacity disabled:opacity-60"
        >
          {step >= agentSteps.length ? "Run again" : running ? "Running…" : "Run the agent"}
        </button>
        <p className="text-sm text-[#7fe0b4]" role="status" aria-live="polite">
          {step >= agentSteps.length && "Both reports are ready."}
        </p>
      </div>
    </Panel>
  );
}
