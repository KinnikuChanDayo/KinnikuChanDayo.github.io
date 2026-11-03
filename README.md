# 筋肉ちゃんだよ！公式サイト（KinnikuChanDayo）

「筋肉はある。エイムはない。」— ゲーム配信者 **筋肉ちゃんだよ！** の公式ホームページです。

- 費用：初期0円・月額0円（GitHub Pages で無料公開）
- 技術：Vite + React + TypeScript + CSS（バックエンド・DB・有料API・解析ツールなし）
- 個人情報の収集なし、Cookieも使っていません

---

## よく使う作業

### 1. 文章やURLを変える → `src/config/site.ts` だけ編集

| 変えたいもの | 編集する項目 |
| --- | --- |
| キャッチコピー・自己紹介 | `catchcopy` / `heroLead` / `about` / `aboutTags` |
| 配信スケジュール | `schedule` / `scheduleNote` |
| ゲーム | `games` |
| YouTube・X・TikTok・ふわっちのURL | `socials` の `url`（空 `""` のままだと「準備中」表示） |
| Doneru・プレゼントリスト | `support.doneruUrl` / `support.giftListUrl`（空なら非表示） |

URLは必ず `https://` から始まる実在のURLを入れてください。空文字 `""` のものはボタンになりません。

### 2. 公式マスコット画像を入れる

`public/images/mascot.png` に画像を置くだけです（正方形〜縦長、背景透過PNGがおすすめ）。
画像が無い間は、CSSで作った仮のプレースホルダーが表示されます（壊れた画像アイコンは出ません）。

### 3. 動画（BEST MOMENTS）を追加する

`src/config/site.ts` の `videos` に追記します。

```ts
videos: [
  { title: "222mスナイパーで2連続ノック", url: "https://youtube.com/shorts/xxxxxxxx", thumbnail: "images/videos/sniper.jpg", kind: "Shorts" },
],
```

- サムネ画像は `public/images/videos/` に置き、`thumbnail` にそのパスを書きます（無ければ `""` でOK）
- `videos` が空の間は「COMING SOON」表示になります

### 4. OGP画像（SNSでシェアされた時の画像）を設定する

今は画像が未作成のため設定していません。作成したら：

1. `public/images/ogp.png`（1200×630推奨）を置く
2. `index.html` の `<head>` に以下を追加（URLは公開後の実際のURLに）
   ```html
   <meta property="og:image" content="https://kinnikuchandayo.github.io/images/ogp.png" />
   <meta property="og:url" content="https://kinnikuchandayo.github.io/" />
   ```
3. `twitter:card` を `summary_large_image` に変更

---

## 手元で確認する

```bash
npm install
npm run dev      # 開発用サーバー（http://localhost:5173）
npm run build    # 本番ビルド（型チェック込み）→ dist/
npm run preview  # ビルド結果の確認（http://localhost:4173）
```

Node.js 20 以上を推奨します。

---

## GitHub Pages で公開する

### A. おすすめ：リポジトリ名を `KinnikuChanDayo.github.io` にする

GitHubのユーザー名が `KinnikuChanDayo` の場合、URLは **https://kinnikuchandayo.github.io/** になります。

1. GitHubで新しいリポジトリ `KinnikuChanDayo.github.io` を作成（Public）
2. このフォルダをpush
   ```bash
   git init
   git add .
   git commit -m "公式サイト初版"
   git branch -M main
   git remote add origin https://github.com/KinnikuChanDayo/KinnikuChanDayo.github.io.git
   git push -u origin main
   ```
3. GitHubのリポジトリ → **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に変更
4. **Actions** タブで「Deploy to GitHub Pages」が緑になれば公開完了

### B. 別のリポジトリ名で公開する場合（例：`kinniku-site`）

手順は同じです。URLは `https://ユーザー名.github.io/kinniku-site/` になります。
ワークフロー（`.github/workflows/deploy.yml`）がリポジトリ名を見て、Viteの `base` を自動で `/kinniku-site/` に切り替えるので、設定変更は不要です。

> 画面が真っ白になる場合は、Settings → Pages の Source が「GitHub Actions」になっているか、Actions のログでビルドが成功しているかを確認してください。

### 更新するとき

`src/config/site.ts` などを編集 → `git add .` → `git commit -m "更新内容"` → `git push` で自動的に再公開されます。

---

## 構成

```
src/
  components/   Header / Hero / About / Schedule / Games / Videos / Socials / Support / Footer
                common.tsx（共通部品・マスコット表示）, Icon.tsx（軽量SVGアイコン）
  config/site.ts  ← 内容の一元管理
  styles/global.css  ← デザイン（色・余白などはファイル先頭のCSS変数）
  App.tsx / main.tsx
public/
  images/mascot.png  ← 後から配置
  favicon.svg / .nojekyll
.github/workflows/deploy.yml  ← 自動デプロイ
```

## 方針メモ

- ゲームの公式ロゴ・画像、SNSの公式ロゴは使っていません（テキストと汎用アイコンのみ）
- 配信中かどうかの自動判定（LIVEバッジ）は入れていません
- 認証情報・APIキーはこのリポジトリに置かないでください
