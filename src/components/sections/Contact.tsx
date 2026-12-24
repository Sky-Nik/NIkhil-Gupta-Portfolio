import { PROFILE, SOCIALS } from "@/lib/data";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Contact() {
  return (
    <section id="contact" className="sec" aria-labelledby="contact-h">
      <style>{`
        .contact-wrap { max-width: 600px; }
        .contact-tag { font-size: 11px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); font-family: var(--f-mono); margin-bottom: 16px; }
        .contact-tag b { color: var(--accent); }
        .contact-h { font-size: clamp(32px, 5vw, 64px); font-weight: 700; letter-spacing: -.03em; line-height: 1.05; margin-bottom: 32px; }
        .contact-h em { font-family: var(--f-serif); font-style: italic; font-weight: 400; color: var(--accent); }
        .contact-email { font-size: clamp(16px, 2vw, 22px); color: var(--accent); margin-bottom: 40px; word-break: break-all; }
        .contact-socials { display: flex; gap: 16px; flex-wrap: wrap; }
        .contact-socials a { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border: 1px solid var(--line); border-radius: 8px; font-size: 13px; font-weight: 500; transition: border-color .2s, color .2s; }
        .contact-socials a:hover { border-color: var(--accent); color: var(--accent); }
      `}</style>
      <div className="contact-wrap">
        <p className="contact-tag rv"><b>06</b> — Contact</p>
        <h2 className="contact-h rv-mask" id="contact-h">
          <span>{"Let's"} <em>connect.</em></span>
        </h2>
        <a className="contact-email rv" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <div className="contact-socials rv">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
              <SocialIcon name={s.icon} size={16} />
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
