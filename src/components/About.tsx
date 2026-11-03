import { site } from "../config/site";
import { Reveal, SectionHead } from "./common";

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead en="ABOUT ME" ja="筋肉ちゃんについて" id="about-title" />
        <Reveal className="about-card glass">
          <p className="about-name">「{site.name}」</p>
          <div className="about-text">
            {site.about.map((t) => <p key={t}>{t}</p>)}
          </div>
          <ul className="tags" aria-label="特徴">
            {site.aboutTags.map((t) => <li key={t}>#{t}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
