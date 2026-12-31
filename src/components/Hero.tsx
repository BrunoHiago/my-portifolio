import { links, stack, type Content } from "../content";

export function Hero({ hero }: { hero: Content["hero"] }) {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-16 md:pt-24">
      <div className="flex flex-col-reverse gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">{hero.eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink md:text-6xl">
            Bruno Hiago Xavier
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">{hero.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="#investtrack"
              className="rounded-md bg-ink px-4 py-2.5 font-medium text-paper hover:bg-accent"
            >
              {hero.cta} ↓
            </a>
            <a href={links.investtrackDemo} target="_blank" rel="noopener" className="link">{hero.demo}</a>
            <a href={links.github} target="_blank" rel="noreferrer" className="link">GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
            <a href={`mailto:${links.email}`} className="link">{links.email}</a>
          </div>
        </div>
        <img
          src="/img/Profile.jpg"
          alt="Bruno Hiago Xavier"
          width={144}
          height={144}
          className="h-28 w-28 rounded-lg object-cover md:h-36 md:w-36"
        />
      </div>
      <div className="mt-14 border-t border-line pt-6">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">{hero.stackLabel}</p>
        <p className="mt-2 text-sm text-ink">{stack.join(" · ")}</p>
      </div>
    </section>
  );
}
