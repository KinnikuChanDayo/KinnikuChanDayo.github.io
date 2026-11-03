import { site, twitchUrl } from "../config/site";
import { Mascot, TwitchButton } from "./common";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-grid" /><span className="hero-glow hero-glow-1" /><span className="hero-glow hero-glow-2" />
      </div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-en fade-in" style={{ animationDelay: "60ms" }}>{site.heroTitleEn}</p>
          <h1 id="hero-title" className="hero-title fade-in" style={{ animationDelay: "160ms" }}>{site.nameParts.map((t) => <span key={t}>{t}</span>)}</h1>
          <p className="hero-catch fade-in" style={{ animationDelay: "260ms" }}>
            {site.catchParts.map((t, i) => (
              <span key={t} className="nb">
                {i === 0 && <span className="q" aria-hidden="true">「</span>}{t}{i === site.catchParts.length - 1 && <span className="q" aria-hidden="true">」</span>}
              </span>
            ))}
          </p>
          <p className="hero-lead fade-in" style={{ animationDelay: "360ms" }}>
            {site.heroLead.map((l) => <span key={l}>{l}</span>)}
          </p>
          {twitchUrl && (
            <div className="hero-cta fade-in" style={{ animationDelay: "460ms" }}>
              <TwitchButton href={twitchUrl}>Twitchで配信を見る</TwitchButton>
              <a href="#live" className="btn btn-ghost btn-lg">配信スケジュール</a>
            </div>
          )}
          <p className="hero-sub fade-in" style={{ animationDelay: "560ms" }}>フォローすると配信開始の通知が届きます</p>
        </div>
        <div className="hero-visual fade-in" style={{ animationDelay: "220ms" }}>
          <Mascot />
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="自己紹介へスクロール"><span /></a>
    </section>
  );
}
