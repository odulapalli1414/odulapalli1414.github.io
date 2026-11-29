import { skills } from "@/lib/content";
import { Glass, Kicker, Reveal, Scene } from "./ui";

export default function Skills() {
  const all = skills.flatMap((g) => g.items);
  return (
    <div className="relative">
      <Scene id="skills" side="right">
        <Reveal>
          <Kicker>Skills</Kicker>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">
            The toolkit, from screen to model.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Glass className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="font-display text-lg font-semibold">{g.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full bg-ink-3/80 px-3 py-1 text-sm text-text/85">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Glass>
        </Reveal>
      </Scene>

      {/* A slow ribbon of every skill crossing the full width */}
      <div className="relative -mt-16 overflow-hidden border-y border-line/60 bg-ink/40 py-5 backdrop-blur-sm" aria-hidden>
        <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-10 whitespace-nowrap font-display text-[clamp(1.6rem,3vw,2.6rem)] font-bold tracking-tight">
          {[...all, ...all].map((s, i) => (
            <span key={i} className={i % 3 === 1 ? "text-amber" : "text-transparent [-webkit-text-stroke:1px_rgba(233,236,248,0.55)]"}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
