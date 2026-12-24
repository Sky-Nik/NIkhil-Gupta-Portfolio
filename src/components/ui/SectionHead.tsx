export function SectionHead({ n, label, title, accent, id }: { n: string; label: string; title: string; accent: string; id: string }) {
  return (
    <header>
      <p className="tag mono rv"><b>{n}</b> — {label}</p>
      <h2 className="h2" id={id}>
        <span className="rv-mask"><span>{title} <em>{accent}</em></span></span>
      </h2>
    </header>
  );
}
