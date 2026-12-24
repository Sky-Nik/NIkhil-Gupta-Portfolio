export function IntroVideo() {
  return (
    <section id="intro-video" className="sec iv" aria-labelledby="iv-h">
      <style>{`
        .iv { padding: var(--sec) var(--gutter) }
        .iv-label { font-size: 11px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--accent); font-family: var(--f-mono, monospace); margin-bottom: 12px }
        .iv-h { font-size: clamp(32px, 5vw, 64px); font-weight: 700; letter-spacing: -.03em; line-height: 1.05; margin-bottom: 48px }
        .iv-h em { font-family: var(--f-serif, serif); font-weight: 400; font-style: italic; color: var(--accent) }
        .iv-wrap { border-radius: 20px; overflow: hidden; background: #000; box-shadow: inset 0 0 0 1px var(--line, rgba(255,255,255,.08)) }
        .iv-wrap video { display: block; width: 100%; max-height: 540px; object-fit: contain }
      `}</style>
      <p className="iv-label">personal intro</p>
      <h2 className="iv-h" id="iv-h">In my own <em>words.</em></h2>
      <div className="iv-wrap">
        <video controls playsInline preload="metadata">
          <source src="/personal-intro.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
