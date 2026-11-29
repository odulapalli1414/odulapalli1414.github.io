import { education } from "@/lib/content";
import { Glass, Kicker, Reveal, Scene } from "./ui";

export default function Education() {
  return (
    <Scene id="education">
      <Reveal>
        <Kicker>Education</Kicker>
        <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">
          Strong fundamentals, consistent results.
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <Glass className="mt-10">
          <ol className="relative space-y-8 border-l border-line pl-6">
            {education.schools.map((s, i) => (
              <li key={s.school} className="relative">
                <span
                  className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 ${
                    i === 0 ? "border-amber bg-amber" : "border-muted bg-ink"
                  }`}
                  aria-hidden
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl font-semibold">{s.school}</h3>
                  <p className="text-sm text-muted">{s.period}</p>
                </div>
                <p className="mt-1 text-text/80">{s.detail}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-amber/15 px-3 py-1 font-display text-sm font-semibold text-amber">{s.score}</span>
                  <span className="text-sm text-muted">{s.place}</span>
                </div>
              </li>
            ))}
          </ol>
        </Glass>
      </Reveal>

      <Reveal delay={0.15}>
        <ul className="mt-5 space-y-3" aria-label="Certifications">
          {education.certifications.map((c) => (
            <li key={c.name}>
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-line/80 bg-ink/55 p-5 backdrop-blur-xl transition-colors hover:border-amber"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7fe0b4]/15 text-[#7fe0b4]" aria-hidden>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="9" r="6" />
                    <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
                  </svg>
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{c.name}</span>
                  <span className="block text-sm text-muted">
                    {c.issuer}
                    {c.date && `, ${c.date}`}
                  </span>
                </span>
                <span className="hidden text-sm text-muted transition-colors group-hover:text-amber sm:block">View certificate</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Scene>
  );
}
