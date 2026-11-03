import { hasUrl, site } from "../config/site";
import { Icon } from "./Icon";
import { ExtLink, Reveal, SectionHead } from "./common";

export function Socials() {
  return (
    <section className="section" id="socials" aria-labelledby="socials-title">
      <div className="container">
        <SectionHead en="SOCIALS" ja="SNS・配信先" id="socials-title" />
        <ul className="socials">
          {site.socials.map((s, i) => {
            const live = hasUrl(s.url);
            const inner = (
              <>
                <span className="social-icon"><Icon name={s.id} size={26} /></span>
                <span className="social-text">
                  <span className="social-name">{s.name}</span>
                  <span className="social-label">{live ? s.label : "準備中"}</span>
                </span>
                {live && <Icon name="external" size={18} className="social-arrow" />}
              </>
            );
            return (
              <Reveal as="li" key={s.id} delay={i * 60}>
                {live ? (
                  <ExtLink href={s.url} className={`social-card glass is-live social-${s.id}`} label={`${s.name}（新しいタブで開きます）`}>{inner}</ExtLink>
                ) : (
                  <div className="social-card glass is-soon" aria-disabled="true">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
