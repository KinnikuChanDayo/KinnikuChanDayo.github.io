import { site } from "../config/site";
import { Icon } from "./Icon";
import { Reveal, SectionHead } from "./common";

// 公式ロゴ・ゲーム画像は使わず、テキストと汎用アイコンのみでデザイン
export function Games() {
  return (
    <section className="section" id="games" aria-labelledby="games-title">
      <div className="container">
        <SectionHead en="GAMES" ja="よく遊ぶゲーム" id="games-title" />
        <ul className="games">
          {site.games.map((g, i) => (
            <Reveal as="li" key={g.name} className="game-card glass" delay={i * 70}>
              <span className="game-num" aria-hidden="true">0{i + 1}</span>
              <span className="game-icon"><Icon name={g.icon} size={30} /></span>
              <p className="game-tag">{g.tag}</p>
              <h3 className="game-name">{g.name}</h3>
              <p className="game-desc">{g.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
