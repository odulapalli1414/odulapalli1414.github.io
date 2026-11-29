import { publication } from "@/lib/content";
import { Glass, Kicker, Reveal, Scene } from "./ui";

export default function Publication() {
  return (
    <Scene id="publication" side="right">
      <Reveal>
        <Kicker>Publication</Kicker>
        <p className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">
          Published research in medical AI.
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <Glass className="mt-10">
          <p className="text-sm text-amber">
            {publication.venue}, {publication.date}
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-snug sm:text-[1.7rem]">{publication.title}</h2>
          <p className="mt-4 leading-relaxed text-text/75">{publication.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
            {publication.tags.map((t) => (
              <li key={t} className="rounded-full bg-ink-3/80 px-3 py-1 text-sm text-text/85">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={publication.code}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-text px-5 py-2.5 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              View the code on GitHub
            </a>
            <a
              href={publication.certificate}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-5 py-2.5 transition-colors hover:border-text"
            >
              View certificate
            </a>
          </div>
        </Glass>
      </Reveal>
    </Scene>
  );
}
