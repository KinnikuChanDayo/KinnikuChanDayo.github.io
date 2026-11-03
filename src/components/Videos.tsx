import { useState } from "react";
import { asset, hasUrl, site, type Video } from "../config/site";
import { Icon } from "./Icon";
import { ExtLink, Reveal, SectionHead } from "./common";

function Thumb({ v }: { v: Video }) {
  const [ok, setOk] = useState(!!v.thumbnail);
  return ok ? (
    <img src={asset(v.thumbnail)} alt="" loading="lazy" decoding="async" onError={() => setOk(false)} />
  ) : (
    <span className="video-noimg" aria-hidden="true"><Icon name="video" size={40} /></span>
  );
}

export function Videos() {
  const videos = site.videos.filter((v) => hasUrl(v.url));
  return (
    <section className="section section-alt" id="videos" aria-labelledby="videos-title">
      <div className="container">
        <SectionHead en="BEST MOMENTS" ja="名場面・ショート動画" id="videos-title" />
        {videos.length > 0 ? (
          <ul className="videos">
            {videos.map((v, i) => (
              <Reveal as="li" key={v.url} delay={i * 60}>
                <ExtLink href={v.url} className="video-card glass" label={`${v.title}（新しいタブで開きます）`}>
                  <span className="video-thumb"><Thumb v={v} /><span className="video-play" aria-hidden="true"><Icon name="play" size={26} /></span></span>
                  <span className="video-meta">
                    {v.kind && <span className="video-kind">{v.kind}</span>}
                    <span className="video-title">{v.title}</span>
                  </span>
                </ExtLink>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="coming glass">
            <span className="coming-icon"><Icon name="clip" size={34} /></span>
            <p className="coming-en">COMING SOON</p>
            <p className="coming-ja">切り抜き・ショート動画を準備中です</p>
            <p className="coming-sub">公開したらここに並びます。お楽しみに！</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
