# giorno.co.jp

合同会社Giorno のコーポレートサイト兼 LP。[Astro](https://astro.build/) 7 で静的生成し、GitHub Pages に公開します。

## 構成

```
src/
  pages/        各ページ（index, products/, tencho-daiko, services, company, soudan, privacy, 404, robots.txt）
  layouts/      Base.astro（meta / OGP / JSON-LD / ヘッダー・フッター）
  components/   Header, Footer, Button, Icon（線アイコン）, PhoneShot（スマホ枠のスクショ）, Faq, CtaBand, PageHead
  data/         site.ts（会社情報・連絡先・フォーム送信先）, products.ts（プロダクト一覧）, ld.ts（構造化データのヘルパー）
  styles/       global.css（デザイントークン・共通スタイル）
public/         そのまま配信されるファイル（assets, og, favicon.svg, CNAME）
docs/           再構築時の調査・設計メモ（棚卸し、調査、ワイヤー）
legacy/         旧サイト（静的 HTML）。確認後に削除してよい
```

## 開発

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に出力
npm run preview  # dist/ をローカルで確認
```

Node 22.23 以上（偶数版）が必要です。

## デプロイ

`main` に push すると `.github/workflows/deploy.yml` がビルドして GitHub Pages に公開します。

初回のみ、リポジトリの Settings → Pages で **Source を「GitHub Actions」** に変更してください（従来の「Deploy from a branch」のままだと旧 HTML が配信されます）。独自ドメイン `giorno.co.jp` は Pages 設定側で保持されます（`public/CNAME` も同梱）。

## プロダクトの追加

`src/data/products.ts` に 1 件追加すると、トップと `/products/` の両方にカードが出ます。詳細ページは `src/pages/<slug>.astro` を `tencho-daiko.astro` を参考に作り、`href` で結びます。

## 画像の差し替え

写真は `src/assets/photos/`、アプリ画面のスクリーンショットは `src/assets/app/`、イラスト（SVG）は `public/assets/illust/` にあります。差し替えるときは同じファイル名で上書きしてください。実写真・スクリーンショットは `src/assets/` に置き、Astro の `<Image>` で読み込むと自動で最適化されます（`public/` 直下は無加工配信）。

## 今回あえて載せていない内容

料金の金額、運用の数字（開始時期・人数・店舗数）、代表の写真・プロフィール、コンサル実績。`docs/03-wireframe.md` の「決定事項」を参照。
