import { useEffect, useState } from "react";
import { site, twitchUrl } from "../config/site";
import { Icon } from "./Icon";

const nav = [
  { href: "#about", label: "ABOUT" },
  { href: "#live", label: "LIVE" },
  { href: "#games", label: "GAMES" },
  { href: "#videos", label: "VIDEOS" },
  { href: "#socials", label: "SOCIALS" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => { document.removeEventListener("keydown", onKey); document.body.classList.remove("no-scroll"); };
  }, [open]);

  // モバイルメニューはheaderの外に置く（headerのbackdrop-filterがfixed要素の基準になってしまうため）
  return (
    <>
    <header className={`header ${scrolled || open ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="logo" aria-label={`${site.name} トップへ`}>
          <span className="logo-mark" aria-hidden="true">K</span>
          <span className="logo-text">
            <span className="logo-ja">{site.name}</span>
            <span className="logo-en">{site.nameEn}</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="メインメニュー">
          <ul>
            {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
          </ul>
        </nav>

        <div className="header-actions">
          {twitchUrl && (
            <a href={twitchUrl} className="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer" aria-label="Twitchで見る（新しいタブで開きます）">
              <Icon name="twitch" size={18} /><span>Twitch</span>
            </a>
          )}
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "メニューを閉じる" : "メニューを開く"} onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>
    </header>

      <div id="mobile-menu" className={`nav-mobile ${open ? "is-open" : ""}`} hidden={!open}>
        <nav aria-label="モバイルメニュー">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} onClick={() => setOpen(false)}>{n.label}<Icon name="arrow" size={18} /></a></li>
            ))}
          </ul>
          {twitchUrl && (
            <a href={twitchUrl} className="btn btn-primary btn-md btn-block" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              <Icon name="play" size={18} /><span>Twitchで配信を見る</span>
            </a>
          )}
        </nav>
      </div>
    </>
  );
}
