import type { Content } from "../content";
import { SectionLabel } from "./SectionLabel";

export function ProjectsSection({ p }: { p: Content["projects"] }) {
  return (
    <section id="projetos" className="mx-auto max-w-5xl px-6 pb-20">
      <SectionLabel index="03">{p.label}</SectionLabel>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {p.items.map((project) => (
          <li key={project.title} className="flex flex-col overflow-hidden rounded-md border border-line bg-surface">
            <img src={project.image} alt="" className="h-36 w-full border-b border-line object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{project.kind}</p>
              <h3 className="mt-1 text-lg font-semibold text-ink">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/80">{project.body}</p>
              <p className="mt-4 font-mono text-[11px] text-muted">{project.tags.join(" · ")}</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="link">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
