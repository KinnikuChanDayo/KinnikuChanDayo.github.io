import { site, twitchUrl } from "../config/site";
import { Icon } from "./Icon";
import { Reveal, SectionHead, TwitchButton } from "./common";

// 実際の配信状態は確認できないため、LIVEバッジや自動判定は表示しない
export function Schedule() {
  return (
    <section className="section section-alt" id="live" aria-labelledby="live-title">
      <div className="container">
        <SectionHead en="LIVE STREAM" ja="配信スケジュール" id="live-title" />
        <ul className="schedule">
          {site.schedule.map((s, i) => (
            <Reveal as="li" key={s.day} className="schedule-card glass" delay={i * 80}>
              <div className="schedule-day">
                <span className="schedule-en">{s.dayEn}</span>
                <span className="schedule-ja">{s.day}</span>
              </div>
              <div className="schedule-body">
                <p className="schedule-time"><Icon name="clock" size={22} /><span>{s.time}</span></p>
                <p className="schedule-detail">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <Reveal className="schedule-foot">
          <p className="note"><Icon name="info" size={18} /><span>{site.scheduleNote}</span></p>
          {twitchUrl && <TwitchButton href={twitchUrl} size="md">Twitchをフォローする</TwitchButton>}
        </Reveal>
      </div>
    </section>
  );
}
