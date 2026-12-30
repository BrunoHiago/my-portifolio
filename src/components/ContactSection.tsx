import { links, type Content } from "../content";
import { SectionLabel } from "./SectionLabel";

export function ContactSection({ c }: { c: Content["contact"] }) {
  return (
    <section id="contato" className="border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <SectionLabel index="04">{c.label}</SectionLabel>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink md:text-4xl">{c.title}</h2>
        <p className="mt-4 max-w-xl text-ink/80">{c.body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a href={`mailto:${links.email}`} className="rounded-md bg-ink px-4 py-2.5 font-medium text-paper hover:bg-accent">
            {links.email}
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="link">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-2 font-mono text-[11px] text-muted">
          <p>© {new Date().getFullYear()} Bruno Hiago Xavier</p>
          <p>{c.made}</p>
        </div>
      </div>
    </section>
  );
}
