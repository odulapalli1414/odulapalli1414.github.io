"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { experience } from "@/lib/content";
import { AgentDemo, ConnectorDemo, ServicesDemo } from "./WorkDemos";
import { Glass, Kicker, Reveal } from "./ui";

/** Counts a metric like "~40%" or "10,000+" up from zero the first time it is seen. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  const suffix = match?.[3] ?? "";
  const valid = !!match;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !valid) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target, valid]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} aria-label={value}>
      {prefix}
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const demos = [
  { id: "connectors", label: "Connector setup", Demo: ConnectorDemo },
  { id: "services", label: "Monolith to microservices", Demo: ServicesDemo },
  { id: "agent", label: "Report agent", Demo: AgentDemo },
];

export default function ExperienceSection() {
  const [tab, setTab] = useState(demos[0].id);
  const Active = demos.find((d) => d.id === tab)!.Demo;

  return (
    <section id="experience" className="relative py-28 lg:py-36">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 xl:px-12">
        <div className="w-full lg:w-[64%]">
          <Reveal>
            <Kicker>Experience</Kicker>
            <h2 className="font-display text-[clamp(2.6rem,6vw,5.2rem)] font-bold leading-[0.92] tracking-[-0.04em]">
              {experience.role}
              <span className="block text-muted">at {experience.company}</span>
            </h2>
            <p className="mt-6 text-muted">
              {experience.location}, {experience.period}
            </p>
            <p className="mt-4 max-w-[40rem] text-lg leading-relaxed text-text/85">{experience.summary}</p>
          </Reveal>

          {/* Impact in numbers */}
          <Reveal delay={0.05}>
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line/80 bg-line/60 backdrop-blur-xl md:grid-cols-3">
              {experience.metrics.map((m) => (
                <div key={m.label} className="bg-ink/75 p-5 sm:p-6">
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <p className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-bold leading-none tracking-[-0.03em] text-amber tabular-nums">
                      <CountUp value={m.value} />
                    </p>
                    <p className="mt-3 text-sm leading-snug text-text/75">{m.label}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Everything I worked on, in one place */}
          <Reveal delay={0.05}>
            <Glass className="mt-8 !p-0">
              <ul className="divide-y divide-line/80">
                {experience.groups.map((g) => (
                  <li key={g.title} className="grid gap-3 p-6 sm:grid-cols-[13rem_1fr] sm:gap-8 sm:p-8">
                    <h3 className="font-display text-xl font-semibold leading-tight">{g.title}</h3>
                    <ul className="space-y-2.5 text-text/75">
                      {g.points.map((p) => (
                        <li key={p} className="flex gap-3 leading-relaxed">
                          <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>

          <Reveal>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies used at Zensar">
              {experience.stack.map((t) => (
                <li key={t} className="rounded-full border border-line bg-ink/40 px-3 py-1 text-sm text-text/80 backdrop-blur">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Small working demos of three pieces of the work */}
          <Reveal>
            <h3 className="mt-16 font-display text-2xl font-semibold">Try a simplified version</h3>
            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Demos">
              {demos.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === d.id}
                  onClick={() => setTab(d.id)}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    tab === d.id ? "bg-text text-ink" : "border border-line bg-ink/40 text-text/80 hover:border-muted"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <div className="mt-5 max-w-2xl" role="tabpanel">
              <Active />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
