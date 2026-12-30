export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="font-mono text-xs uppercase tracking-wider text-muted">
      <span className="text-accent">{index}</span> — {children}
    </p>
  );
}
