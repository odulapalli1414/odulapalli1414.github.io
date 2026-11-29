import { profile, projects } from "@/lib/content";
import { Glass, Kicker, Reveal, Scene } from "./ui";

export default function Projects() {
  return (
    <Scene id="projects">
      <Reveal>
        <Kicker>Side projects</Kicker>
        <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">
          Things I build after hours.
        </h2>
      </Reveal>

      {projects.length === 0 ? (
        <Reveal delay={0.1}>
          <Glass className="mt-10">
            <p className="text-lg leading-relaxed text-text/80">
              My experiments and open-source work live on GitHub. Featured projects will appear here as I ship them.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-text px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
              Open my GitHub
            </a>
          </Glass>
        </Reveal>
      ) : (
        <div className="mt-10 space-y-5">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <Glass>
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-text/75">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.stack.map((t) => (
                    <li key={t} className="rounded-full bg-ink-3/80 px-3 py-1 text-sm">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex gap-5 text-sm font-medium">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-amber hover:underline">
                      View code
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-amber hover:underline">
                      Try the demo
                    </a>
                  )}
                </div>
              </Glass>
            </Reveal>
          ))}
        </div>
      )}
    </Scene>
  );
}
