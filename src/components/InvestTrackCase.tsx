import { accrualExcerpt, investtrackStack, links, type Content } from "../content";
import { SectionLabel } from "./SectionLabel";

function Box({ title, detail, emphasis = false }: { title: string; detail: string; emphasis?: boolean }) {
  return (
    <div className={`rounded-md border px-4 py-3 ${emphasis ? "border-ink bg-ink text-paper" : "border-line bg-surface"}`}>
      <p className="text-sm font-semibold">{title}</p>
      <p className={`mt-0.5 font-mono text-[11px] ${emphasis ? "text-paper/70" : "text-muted"}`}>{detail}</p>
    </div>
  );
}

function Arrow() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center py-1 font-mono text-muted md:px-2 md:py-0">
      <span className="md:hidden">↓</span>
      <span className="hidden md:inline">→</span>
    </span>
  );
}

export function InvestTrackCase({ c }: { c: Content["case"] }) {
  const a = c.architecture;
  return (
    <section id="investtrack" className="border-y border-line bg-surface/60">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <SectionLabel index="01">{c.label}</SectionLabel>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink md:text-5xl">InvestTrack</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{c.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={links.investtrackDemo}
            target="_blank"
            rel="noopener"
            className="rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-paper hover:bg-accent"
          >
            {c.demoCta} ↗
          </a>
          <p className="max-w-md text-xs leading-snug text-muted">{c.demoNote}</p>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-4">
          {c.facts.map((fact) => (
            <div key={fact.label} className="bg-paper p-5">
              <dt className="sr-only">{fact.label}</dt>
              <dd className="font-mono text-2xl font-medium text-ink">{fact.value}</dd>
              <dd className="mt-1 text-xs leading-snug text-muted">{fact.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold text-ink">{c.problemTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{c.problem}</p>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-ink">{c.decisionsTitle}</h3>
            <ol className="mt-3 space-y-6">
              {c.decisions.map((decision, i) => (
                <li key={decision.title} className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-medium text-ink">{decision.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink/75">{decision.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-sm font-semibold text-ink">{c.architectureTitle}</h3>
          <div className="mt-4 rounded-md border border-line bg-paper p-5">
            <div className="flex flex-col items-stretch md:flex-row md:items-center">
              <div className="flex flex-col gap-2 md:w-52">
                <Box title={a.web} detail={a.webDetail} />
                <Box title={a.auth} detail={a.authDetail} />
              </div>
              <Arrow />
              <div className="md:w-56">
                <Box title={a.api} detail={a.apiDetail} emphasis />
              </div>
              <Arrow />
              <div className="flex flex-col gap-2 md:w-52">
                <Box title={a.db} detail={a.dbDetail} />
                <Box title={a.cache} detail={a.cacheDetail} />
                <Box title={a.external} detail={a.externalDetail} />
              </div>
            </div>
            <p className="mt-4 font-mono text-[11px] text-muted">* {a.externalNote}</p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-5">
          <div className="min-w-0 md:col-span-3">
            <h3 className="text-sm font-semibold text-ink">{c.codeTitle}</h3>
            <pre className="mt-4 overflow-x-auto rounded-md bg-code p-5 font-mono text-[12px] leading-relaxed text-code-fg">
              <code>{accrualExcerpt}</code>
            </pre>
            <p className="mt-2 text-xs text-muted">{c.codeCaption}</p>
          </div>
          <div className="min-w-0 md:col-span-2">
            <h3 className="text-sm font-semibold text-ink">{c.stackTitle}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {investtrackStack.map((tech) => (
                <li key={tech} className="rounded border border-line bg-paper px-2 py-1 font-mono text-[11px] text-ink">
                  {tech}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-ink/80">{c.private}</p>
            <a href={`mailto:${links.email}?subject=InvestTrack`} className="link mt-2 inline-block text-sm">
              {c.privateCta} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
