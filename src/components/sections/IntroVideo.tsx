export function IntroVideo() {
  return (
    <section id="intro-video" className="sec iv" aria-labelledby="iv-h">
      <style>{`
        .iv-v{display:block;width:100%;aspect-ratio:16/9;margin-top:48px;border-radius:26px;background:#000;box-shadow:0 0 0 1px var(--line)}
      `}</style>
      <div className="wrap">
        <p className="mono tag">Personal intro</p>
        <h2 className="h2" id="iv-h">In my own <em>words.</em></h2>
        <video className="iv-v" controls playsInline preload="none" poster="/personal-intro.webp" aria-label="Nikhil Gupta introducing himself">
          <source src="/personal-intro.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
