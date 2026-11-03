/** 軽量なインラインSVGアイコン（外部ライブラリ不要）。ブランドロゴは使わず汎用図形のみ。 */
type Name =
  | "play" | "menu" | "close" | "arrow" | "calendar" | "clock" | "info"
  | "squad" | "raid" | "tactical" | "fight" | "video" | "heart" | "chat" | "share" | "clip" | "user"
  | "twitch" | "youtube" | "x" | "tiktok" | "fuwatch" | "gift" | "coin" | "external";

const paths: Record<Name, JSX.Element> = {
  play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></>,
  squad: <><circle cx="12" cy="8" r="3" /><circle cx="5.5" cy="10" r="2.2" /><circle cx="18.5" cy="10" r="2.2" /><path d="M6.5 19a5.5 5.5 0 0 1 11 0M1.8 18a4 4 0 0 1 5.4-3.6M22.2 18a4 4 0 0 0-5.4-3.6" /></>,
  raid: <><path d="M12 3l8 4v5c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V7z" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></>,
  tactical: <><circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="2.5" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></>,
  fight: <path d="M7 11V7.5a1.5 1.5 0 0 1 3 0V10m0-3a1.5 1.5 0 0 1 3 0v3m0-2.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1.5A6.5 6.5 0 0 1 5 13.5V12a1.5 1.5 0 0 1 2-1.4" />,
  video: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" /></>,
  heart: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  share: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" /></>,
  clip: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 6l2 4M12 6l2 4M17 6l2 4" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 20a8 8 0 0 1 16 0" /></>,
  // SNSは公式ロゴではなく、汎用的な図形で表現
  twitch: <><path d="M5 3.5h15v10l-5 5h-4l-3 3v-3H5z" /><path d="M11 8v4M15.5 8v4" /></>,
  youtube: <><rect x="2.5" y="6" width="19" height="12" rx="4" /><path d="M10.5 9.5v5l4-2.5z" fill="currentColor" /></>,
  x: <path d="M5 5l14 14M19 5L5 19" />,
  tiktok: <><path d="M9 3v4M9 19V9" /><circle cx="6.5" cy="17" r="3" /><path d="M14 4v11.5M14 4c0 2.5 2.5 4.5 6 4.5" /></>,
  fuwatch: <><path d="M3 15c0-4 3-7 7-7 1.4-2.5 3.7-4 6.5-4C20 4 21 6 21 8c0 3-2 5-5 5H12" /><path d="M8 20h8" /></>,
  gift: <><rect x="3.5" y="9" width="17" height="11" rx="1.5" /><path d="M2.5 9h19M12 9v11M12 9S10.5 4 8 4.5 7 9 12 9zM12 9s1.5-5 4-4.5S17 9 12 9z" /></>,
  coin: <><circle cx="12" cy="12" r="8.5" /><path d="M14.5 9.2c-.6-.9-1.6-1.4-2.7-1.4-1.6 0-2.8.9-2.8 2.1 0 2.8 5.8 1.5 5.8 4.4 0 1.2-1.2 2.1-2.9 2.1-1.2 0-2.3-.6-2.9-1.5M12 6v1.8M12 16.4V18" /></>,
};

export function Icon({ name, size = 20, className }: { name: Name; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

export type IconName = Name;
