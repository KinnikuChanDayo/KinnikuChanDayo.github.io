import { hasUrl, site, twitchUrl } from "../config/site";
import { Icon, type IconName } from "./Icon";
import { ExtLink, Reveal, SectionHead } from "./common";

const ways: { icon: IconName; label: string }[] = [
  { icon: "chat", label: "コメント" },
  { icon: "heart", label: "フォロー" },
  { icon: "clip", label: "クリップ" },
  { icon: "share", label: "シェア" },
];

export function Support() {
  const links = [
    { url: site.support.doneruUrl, label: "Doneruで応援する", icon: "coin" as IconName },
    { url: site.support.giftListUrl, label: "プレゼントリスト", icon: "gift" as IconName },
  ].filter((l) => hasUrl(l.url));

  return (
    <section className="section section-alt" id="support" aria-labelledby="support-title">
      <div className="container">
        <SectionHead en="SUPPORT KINNIKU" ja="応援について" id="support-title" />
        <Reveal className="support-card glass">
          <p className="support-lead">いつも応援ありがとう！</p>
          <p className="support-text">コメント、フォロー、クリップ、シェアだけでも大きな力になります。<br className="br-pc" />無理のない範囲で、一緒に配信を楽しんでくれたら嬉しいです！</p>
          <ul className="support-ways">
            {ways.map((w) => <li key={w.label}><Icon name={w.icon} size={22} /><span>{w.label}</span></li>)}
          </ul>
          <div className="support-links">
            {twitchUrl && (
              <ExtLink href={twitchUrl} className="btn btn-primary btn-md" label="Twitchでフォローする（新しいタブで開きます）">
                <Icon name="heart" size={18} /><span>Twitchでフォローする</span>
              </ExtLink>
            )}
            {links.map((l) => (
              <ExtLink key={l.label} href={l.url} className="btn btn-ghost btn-md" label={`${l.label}（新しいタブで開きます）`}>
                <Icon name={l.icon} size={18} /><span>{l.label}</span>
              </ExtLink>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
