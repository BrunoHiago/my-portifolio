import type { Content } from "../content";
import { SectionLabel } from "./SectionLabel";

export function ExperienceSection({ e }: { e: Content["experience"] }) {
  return (
    <section id="experiencia" className="mx-auto max-w-5xl px-6 py-20">
      <SectionLabel index="02">{e.label}</SectionLabel>
      <div className="mt-8 grid gap-12 md:grid-cols-3">
        <ol className="space-y-10 md:col-span-2">
          {e.jobs.map((job) => (
            <li key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-ink">
                  {job.role} <span className="font-normal text-muted">· {job.company}</span>
                </h3>
                <span className="font-mono text-xs text-muted">{job.period}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{job.body}</p>
            </li>
          ))}
        </ol>
        <div>
          <h3 className="text-sm font-semibold text-ink">{e.educationTitle}</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink/80">
            {e.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
