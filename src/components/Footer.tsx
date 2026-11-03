import { site, twitchUrl } from "../config/site";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-logo">{site.heroTitleEn}</p>
        <p className="footer-catch">{site.catchcopy}</p>
        {twitchUrl && (
          <a className="footer-link" href={twitchUrl} target="_blank" rel="noopener noreferrer" aria-label="Twitch（新しいタブで開きます）">
            <Icon name="twitch" size={18} /><span>twitch.tv/{site.nameEn}</span>
          </a>
        )}
        <p className="footer-copy"><small>{site.copyright}</small></p>
      </div>
    </footer>
  );
}
