# giorno.co.jp 会社HP

合同会社Giorno の会社ホームページです。GitHub Pages で公開しています。
**main ブランチにコミットすると、自動でビルド＆公開されます**（1分ほどで反映）。

## 構成

| パス | 内容 |
|---|---|
| `index.html` | トップページ |
| `tencho-daiko/index.html` | 「店長代理!」の紹介ページ |
| `company/index.html` | 会社概要 |
| `privacy/index.html` | プライバシーポリシー |
| `soudan/index.html` | 相談フォーム |
| `assets/` | 画像（ロゴなど） |
| `CNAME` | 独自ドメイン（giorno.co.jp）の設定ファイル |

各ページは HTML 1ファイルで完結しています（CSS もファイルの中に書いてあります）。ビルド作業は要りません。

## 編集のしかた

1. 編集したいファイルを開いて、右上の鉛筆アイコン（Edit this file）で編集
2. 一番下の「Commit changes」でコミット → 自動で公開されます
3. 画像を足すときは `assets/` に入れて、ページから相対パスで参照してください
   - 例：`tencho-daiko/index.html` からは `../assets/ファイル名`

## 触るときの注意

- **`CNAME` は消さない・変えないでください。** 消すと giorno.co.jp で開けなくなります。
- **相談フォーム（`soudan/index.html`）は Google Apps Script と連動しています。** フォームの項目名と送信先 URL は変えないでください（文言の変更は大丈夫です）。
- 製品名は **「店長代理!」**（末尾に「!」）で統一しています。ロゴ画像は `assets/tencho-daiko-logo-horizontal.png`（横）／`tencho-daiko-logo-stacked.png`（縦）／`tencho-daiko-icon.png`（アイコン）です。
- トップページのヘッダーロゴは `assets/giorno-logo-anim.gif`（アニメーション版）を使っています。

## 公開先

- https://giorno.co.jp/
- リポジトリ： https://github.com/mitsume-coffee/giorno-hp
