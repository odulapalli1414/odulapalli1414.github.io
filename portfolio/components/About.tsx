import { about } from "@/lib/content";
import { Glass, Kicker, Reveal, Scene } from "./ui";

export default function About() {
  return (
    <Scene id="about">
      <Reveal>
        <Kicker>About me</Kicker>
        <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.03em]">
          {about.statement}
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <Glass className="mt-10">
          <div className="space-y-4 leading-relaxed text-text/80">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Glass>
      </Reveal>
    </Scene>
  );
}
