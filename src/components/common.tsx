import { useEffect, useRef, useState, type ReactNode } from "react";
import { asset, site } from "../config/site";
import { Icon } from "./Icon";

/** スクロールで控えめにフェードイン（prefers-reduced-motion時はCSS側で無効） */
export function Reveal({ children, className = "", as: Tag = "div", delay = 0 }: { children: ReactNode; className?: string; as?: "div" | "li" | "article"; delay?: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`reveal ${shown ? "is-shown" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function SectionHead({ en, ja, id }: { en: string; ja: string; id: string }) {
  return (
    <div className="section-head">
      <p className="section-en" aria-hidden="true">{en}</p>
      <h2 id={id} className="section-ja">{ja}</h2>
    </div>
  );
}

/** 外部リンク（新しいタブ・安全なrel付き） */
export function ExtLink({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  );
}

export function TwitchButton({ href, children, size = "lg" }: { href: string; children: ReactNode; size?: "lg" | "md" }) {
  return (
    <ExtLink href={href} className={`btn btn-primary btn-${size}`} label={`${typeof children === "string" ? children : "Twitchを開く"}（新しいタブで開きます）`}>
      <Icon name="play" size={size === "lg" ? 22 : 18} />
      <span>{children}</span>
      <Icon name="external" size={16} className="btn-ext" />
    </ExtLink>
  );
}

/** 公式マスコット。画像が読み込めた時だけ<img>を出し、無い時はCSSのプレースホルダー（壊れた画像アイコンを出さない） */
export function Mascot() {
  const [state, setState] = useState<"loading" | "ok" | "missing">("loading");
  const src = asset(site.mascot.src);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setState(img.naturalWidth > 0 ? "ok" : "missing");
    img.onerror = () => setState("missing");
    img.src = src;
  }, [src]);
  return (
    <div className="mascot" data-state={state}>
      <div className="mascot-ring" aria-hidden="true" />
      {state === "ok" ? (
        <img className="mascot-img" src={src} alt={site.mascot.alt} width={633} height={900} decoding="async" />
      ) : (
        <div className="mascot-placeholder" role="img" aria-label="公式マスコット画像（準備中）">
          <span className="mp-head" /><span className="mp-phones" /><span className="mp-body" />
          <span className="mp-text">MASCOT<br />COMING SOON</span>
        </div>
      )}
    </div>
  );
}
