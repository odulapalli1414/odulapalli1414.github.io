import { work } from "@/lib/content";
import { AgentDemo, ConnectorDemo, ServicesDemo } from "./WorkDemos";
import { Kicker, Reveal, Scene } from "./ui";

const demos = {
  connectors: ConnectorDemo,
  services: ServicesDemo,
  agent: AgentDemo,
};

export default function Work() {
  return (
    <div id="work">
      {work.cases.map((c, i) => {
        const Demo = demos[c.demo];
        return (
          <Scene key={c.id} id={c.id} side={i % 2 === 1 ? "right" : "left"}>
            {i === 0 && (
              <Reveal>
                <h2 className="mb-16 font-display text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.9] tracking-[-0.045em]">
                  What I&apos;ve built
                </h2>
              </Reveal>
            )}
            <Reveal>
              <Kicker>
                Case study {i + 1} of {work.cases.length}, {work.company}
              </Kicker>
              <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.05] tracking-[-0.025em]">
                {c.title}
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-text/85">{c.summary}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <ul className="mt-6 space-y-3 text-text/70">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {c.stack.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-ink/40 px-3 py-1 text-sm text-text/80 backdrop-blur">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15} className="mt-10">
              <Demo />
            </Reveal>
          </Scene>
        );
      })}
    </div>
  );
}
