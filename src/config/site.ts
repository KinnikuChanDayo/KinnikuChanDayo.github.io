/**
 * サイトの主要な内容はすべてこのファイルで管理しています。
 * 文章・URL・動画を変えたいときは、基本的にここだけ編集すればOKです。
 *
 * URLが未設定のものは空文字 "" のままにしてください。
 * 空文字のリンクはボタンとして表示されません（「準備中」表示になります）。
 */

export type SocialId = "twitch" | "youtube" | "x" | "tiktok" | "fuwatch";

export interface SocialLink {
  id: SocialId;
  name: string;
  /** 例: "https://www.youtube.com/@xxxx"。未設定なら "" */
  url: string;
  /** カードに出す短い説明 */
  label: string;
}

export interface Game {
  name: string;
  /** 英語の短いサブ見出し */
  tag: string;
  description: string;
  /** カードのアイコン種類 */
  icon: "squad" | "raid" | "tactical" | "fight";
}

export interface Video {
  title: string;
  /** YouTube / YouTube Shorts / Twitchクリップ等のURL */
  url: string;
  /** サムネ画像のパス（例: "images/videos/short01.jpg"）またはURL。無ければ "" */
  thumbnail: string;
  /** 任意: "Shorts" "切り抜き" など */
  kind?: string;
}

export interface ScheduleItem {
  day: string;
  dayEn: string;
  time: string;
  detail: string;
}

export const site = {
  name: "筋肉ちゃんだよ！",
  nameEn: "KinnikuChanDayo",
  heroTitleEn: "KINNIKU CHAN DAYO",
  catchcopy: "筋肉はある。エイムはない。",
  /** 改行位置の調整用（スマホで変な所で折り返さないように分割） */
  nameParts: ["筋肉ちゃん", "だよ！"],
  catchParts: ["筋肉はある。", "エイムはない。"],

  heroLead: ["筋トレ好きの顔出しゲーム配信者。", "朝は雑談、昼はゲーム。", "初見さんも大歓迎！"],

  about: [
    "筋トレとゲームが大好きな顔出し配信者。",
    "筋肉は鍛えているけど、エイムはまだまだ修行中。",
    "APEXやARC Raidersを中心に、視聴者のみんなと楽しくゲームしています。",
    "初見さんも、コメントだけの参加も、見る専の人も大歓迎！",
    "一緒に笑って、盛り上がっていこう！",
  ],

  aboutTags: ["顔出し配信", "筋トレ好き", "雑談大好き", "初見さん歓迎"],

  /** マスコット画像（public/images/mascot.png に置く）。無い場合は自動でプレースホルダー表示 */
  mascot: {
    src: "images/mascot.png",
    alt: "筋肉ちゃんだよ！の公式マスコット。紫×黒のゲーミングヘッドセットをつけた筋肉質なデフォルメキャラクター",
  },

  schedule: [
    { day: "平日", dayEn: "WEEKDAY", time: "8:00〜", detail: "朝カフェ雑談 → ゲーム配信" },
    { day: "土日", dayEn: "WEEKEND", time: "不定期", detail: "配信がある日はTwitchでお知らせ" },
  ] as ScheduleItem[],
  scheduleNote: "配信時間は変更になる場合があります。最新情報はTwitchをご確認ください。",

  games: [
    { name: "APEX Legends", tag: "BATTLE ROYALE", icon: "squad", description: "メインタイトル。部隊で撃ち合うバトロワ。勝っても負けても全力で叫びます。" },
    { name: "ARC Raiders", tag: "EXTRACTION", icon: "raid", description: "物資を集めて生還を目指す脱出系シューター。APEXと並ぶ配信の中心タイトル。" },
    { name: "VALORANT", tag: "TACTICAL FPS", icon: "tactical", description: "5対5のタクティカルシューター。エイムの修行場。" },
    { name: "TEKKEN 8", tag: "FIGHTING", icon: "fight", description: "1対1の格闘ゲーム。ここでは筋肉が活きる……はず。" },
  ] as Game[],

  /**
   * 動画を追加するとBEST MOMENTSにカードが並びます。空の間は「準備中」表示。
   * 例:
   * { title: "222mスナイパーで2連続ノック", url: "https://youtube.com/shorts/xxxx", thumbnail: "images/videos/sniper.jpg", kind: "Shorts" },
   */
  videos: [] as Video[],

  socials: [
    { id: "twitch", name: "Twitch", url: "https://www.twitch.tv/KinnikuChanDayo", label: "ライブ配信はこちら" },
    { id: "youtube", name: "YouTube", url: "https://www.youtube.com/@KinnikuChanDayo", label: "実況動画・ショート" },
    { id: "x", name: "X", url: "https://x.com/kinnikuchandayo", label: "配信のお知らせ" },
    { id: "tiktok", name: "TikTok", url: "https://www.tiktok.com/@kinnikuchandayo", label: "ショート動画" },
    { id: "fuwatch", name: "ふわっち", url: "", label: "ライブ配信" },
  ] as SocialLink[],

  support: {
    doneruUrl: "",
    giftListUrl: "",
  },

  copyright: "© 2026 KinnikuChanDayo",
} as const;

export const twitchUrl = site.socials.find((s) => s.id === "twitch")?.url ?? "";

/** public/ 以下のファイルを、GitHub Pagesのサブパスでも壊れないURLにする */
export const asset = (path: string) => (/^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`);

/** URLが設定済みか（空文字や空白のみは未設定扱い） */
export const hasUrl = (url: string | undefined): url is string => !!url && /^https?:\/\//.test(url.trim());
