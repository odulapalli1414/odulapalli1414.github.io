import { community } from "@/lib/content";
import { Kicker, Reveal, Scene } from "./ui";

export default function Community() {
  return (
    <Scene id="community">
      <Reveal>
        <Kicker>Community</Kicker>
        <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">
          Giving back, in classrooms and on the coast.
        </h2>
      </Reveal>
      <div className="mt-10 space-y-5">
        {community.map((c, i) => (
          <Reveal key={c.title} delay={0.08 * (i + 1)}>
            <article className="rounded-3xl border border-line/80 bg-ink/55 p-6 backdrop-blur-xl sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-2xl font-semibold">{c.title}</h3>
                <p className="text-sm text-muted">{c.date}</p>
              </div>
              <p className="mt-1 text-sm text-amber">{c.org}</p>
              <p className="mt-4 leading-relaxed text-text/80">{c.description}</p>
              <a
                href={c.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-text"
              >
                View certificate
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </Scene>
  );
}
