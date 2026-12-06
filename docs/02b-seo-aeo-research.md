# ②-B SEO / AEO / 日本語組版 / Astro×GitHub Pages の調査（2026-12-06）

調査はサブエージェントが一次情報（Google 公式ドキュメント、OpenAI/Perplexity のボット仕様、Astro 公式、web.dev 等）を読んでまとめたもの。出典 URL は各項目末尾。

## 1. SEO / AEO チェックリスト

### Google の立場: AEO/GEO は特別な施策ではなく通常の SEO
- AI Overviews / AI Mode に出るための追加要件は無い。llms.txt・AI 用テキスト・特別なマークアップは Google 検索では使わない。コンテンツを AI 向けに細切れにする、クエリ派生ページの量産は避ける。 https://developers.google.com/search/docs/appearance/ai-features
- 具体策: 独自価値のあるコンテンツ、表示速度と端末対応、インデックス可能な本文、構造化データはページに見えている内容と一致させて検証、画像・動画の併用、Business Profile の最新化。 https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- 他の AI 検索: ChatGPT 検索は robots.txt で **OAI-SearchBot** を許可（GPTBot は学習用）。 https://developers.openai.com/api/docs/bots  Perplexity は **PerplexityBot** を許可。 https://docs.perplexity.ai/guides/bots

### 構造化データの使い分け
- **Organization**: `name / legalName / url / logo(112px以上) / address / email / foundingDate / sameAs` を推奨。トップか会社概要 1 か所でよい。 https://developers.google.com/search/docs/appearance/structured-data/organization
- **LocalBusiness**: 顧客が訪れる物理拠点向け。Giorno は来店型ではないので Organization に住所を載せる。 https://developers.google.com/search/docs/appearance/structured-data/local-business
- **SoftwareApplication**: `aggregateRating` か `review` が必須のためリッチリザルト要件は満たせない。エンティティ記述目的で `WebApplication` を入れるか見送り。 https://developers.google.com/search/docs/appearance/structured-data/software-app
- **FAQPage**: **2026-05-07 以降 FAQ リッチリザルトは Google 検索に表示されない**（ドキュメント削除済み）。schema.org としては有効で害は無い。本文中の FAQ セクションは AI Mode の引用でわずかにプラス。 https://developers.google.com/search/docs/appearance/structured-data/faqpage  https://visible.seranking.com/blog/answer-engine-optimization/
- **BreadcrumbList**: `ListItem` 2 件以上。 https://developers.google.com/search/docs/appearance/structured-data/breadcrumb

### 見出し構造と「質問→即答」型
- H2 を「店長代理!とは？」「LINE でシフト提出はどう動く？」のような質問文にし、直後の 1〜2 文で結論。見出し間 120〜180 語程度の節構成が引用されやすい。ただし最大の説明変数は既存の検索可視性とドメインの信頼。 https://visible.seranking.com/blog/answer-engine-optimization/

### llms.txt
- Google は使わない。Ahrefs 調査（137K ドメイン）で設置サイトの 97% が月間 0 リクエスト。**優先度は低い**。 https://www.ahrefs.com/blog/llmstxt-study/

### E-E-A-T
- 会社概要（法人名・所在地・代表者・設立）、Organization JSON-LD と一致、プライバシーポリシー、更新日。内容変更なしの日付更新は推奨されない。 https://developers.google.com/search/docs/fundamentals/creating-helpful-content

### 技術基礎
- OGP: `og:title / og:type / og:image / og:url` 必須、`og:description / og:site_name / og:locale(ja_JP) / og:image:alt / width / height` 推奨。 https://ogp.me/
- canonical: 絶対 URL・自己参照・末尾スラッシュ統一。 https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Core Web Vitals: LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1。 https://web.dev/articles/vitals
- 画像: 説明的 alt とファイル名、`srcset/sizes`、CSS 背景ではなく `<img>`。 https://developers.google.com/search/docs/appearance/google-images

## 2. 日本語サイト特有の注意点
- Noto Sans JP は Google Fonts CSS API なら 120 分割の unicode-range で配信されるためサブセット化不要。セルフホストするなら pyftsubset。 https://zenn.dev/kymok/articles/c85952bd74a2cf
- `font-display: swap` は CLS を悪化させ得る。`optional`/`fallback` も検討。 https://web.dev/articles/reduce-webfont-size?hl=ja
- `<html lang="ja">`、見出しに `word-break: auto-phrase`（文節改行）、`text-autospace`（和欧間アキ）、`line-break: strict`、英字混在は `overflow-wrap: anywhere`。 https://developer.chrome.com/blog/css-i18n-features?hl=ja

## 3. Astro × GitHub Pages の定石
- 最新メジャーは **Astro 7**（2026-06 リリース、7.4 系）。Node 22.23.4 以上（奇数版不可）。 https://astro.build/blog/astro-7/  https://docs.astro.build/en/guides/upgrade-to/v7/
- 独自ドメインは `site` のみ設定、`base` 不要。`public/CNAME`。Pages の Source は GitHub Actions。`actions/checkout@v7` + `withastro/action@v6` + `actions/deploy-pages@v5`。 https://docs.astro.build/en/guides/deploy/github/
- DNS: apex は A レコード 4 本（185.199.108〜111.153）、www は CNAME。GitHub 側でドメイン検証、Enforce HTTPS。Actions 配信では CNAME ファイルは無視され Pages 設定が正。 https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- 画像は `src/` に置いて `<Image>`/`<Picture>`。sitemap は `@astrojs/sitemap`（`sitemap-index.xml`）＋ robots.txt。 https://docs.astro.build/en/guides/images/  https://docs.astro.build/en/guides/integrations-guide/sitemap/
- View Transitions はブラウザネイティブ（CSS `@view-transition`）を優先、`<ClientRouter />` は不要。 https://docs.astro.build/en/guides/view-transitions/

## 優先リスト（このサイトでの採用判断）

**Must（④で実装）**
- `lang="ja"`、自己参照 canonical、`site` 設定、末尾スラッシュ統一
- Organization JSON-LD をトップと会社概要に、ページ内表記と一致
- 会社概要・プライバシーポリシー・更新日
- OGP 必須 4 項目 + `og:locale` + `og:image`（1200×630）
- sitemap + robots.txt（OAI-SearchBot / PerplexityBot を明示 Allow）
- `withastro/action@v6` ワークフロー、`public/CNAME`
- 画像最適化と alt、LCP 画像は eager
- Noto Sans JP は Google Fonts、`font-display` 調整
- 質問文の見出し + 直後に結論。店長代理!の各機能を H2/H3 で個別に

**Should（④で実装）**
- BreadcrumbList、WebSite/WebPage JSON-LD
- 本文 FAQ セクション（FAQPage JSON-LD は付けるが効果は期待しない）
- `word-break: auto-phrase` / `line-break: strict` / `text-autospace` / `overflow-wrap: anywhere`
- ネイティブ View Transitions + `prefers-reduced-motion`
- 公開後: Search Console、Google Business Profile 登録

**Nice（見送り or 後回し）**
- WebApplication JSON-LD（レビューが揃ったら `aggregateRating` を追加）
- llms.txt
