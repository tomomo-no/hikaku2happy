# ひかくハッピー（hikaku2happy.com）

登山道具の比較サイトです。HTMLだけで動くシンプルなサイトなので、ビルドは不要です。

## ページとファイル
- `index.html` … トップページ（各比較ページへの入口）
- `headlamp/` … 登山用ヘッドランプ比較（https://hikaku2happy.com/headlamp/）
  - `data.js` … ヘッドランプのデータ　`app.js` … 絞り込み・並び替え
- `tent/` … 軽量登山テント比較（https://hikaku2happy.com/tent/）
  - `data.js` … テントのデータ　`app.js` … 絞り込み・並び替え
- `sleepingbag/` … 登山用寝袋（シュラフ）比較（https://hikaku2happy.com/sleepingbag/）
  - `data.js` … 寝袋のデータ　`app.js` … 絞り込み・並び替え　`guide.html` … 選び方
- `sleepingmat/` … 登山用スリーピングマット比較（https://hikaku2happy.com/sleepingmat/）
  - `data.js` … マットのデータ　`app.js` … 絞り込み・並び替え　`guide.html` … 選び方
- `downjacket/` … 登山用ダウンジャケット比較（https://hikaku2happy.com/downjacket/）
  - `data.js` … ダウンジャケットのデータ　`app.js` … 絞り込み・並び替え
- `innerdown/` … インナーダウン比較（https://hikaku2happy.com/innerdown/）
  - `data.js` … インナーダウンのデータ（出典URLつき）　`app.js` … 絞り込み・並び替え・各商品の説明
- `trailpack/` … トレランザック比較（https://hikaku2happy.com/trailpack/）
  - `data.js` … ザックのデータ　`app.js` … 絞り込み・並び替え　`guide.html` … 選び方
- `chainspike/` … チェーンスパイク（軽アイゼン）比較（https://hikaku2happy.com/chainspike/）
  - `data.js` … 商品データ（出典URLつき）　`app.js` … 比較表・しぼりこみ・並び替え・各商品の説明
- `glove/` … 冬山・雪遊び用グローブ比較（https://hikaku2happy.com/glove/）
  - `data.js` … グローブのデータ（出典URLつき）　`app.js` … 比較表・しぼりこみ・並び替え・各商品の説明　`review-soloist.html` … ソロイスト（旧モデル）レビュー
- `gaiter/` … 雪道・雪山用ゲイター（スパッツ）比較（https://hikaku2happy.com/gaiter/）
  - `data.js` … 商品データ（出典URL・丈・重さ・価格の確認日つき）　`app.js` … 比較表・しぼりこみ・並び替え・各商品の説明　`review-sts-alpine.html` … シートゥサミット アルパインゲイター（旧モデル eVent）の使用レビュー
- `socks/` … 冬用ソックス（登山・雪遊び・冬キャンプ）比較（https://hikaku2happy.com/socks/）
  - `data.js` … 商品データ（出典URL・高さ・ウールの混率・価格の確認日つき）とインナーソックス　`app.js` … 比較表・しぼりこみ・並び替え・各商品の説明
- `snowboots/` … スノーブーツ（雪遊び・帰省・冬キャンプ）比較（https://hikaku2happy.com/snowboots/）
  - `data.js` … 商品データ（出典URL・防水・ソール・重さ・価格の確認日つき）　`app.js` … 比較表・しぼりこみ・並び替え・各商品の説明（楽天にないモデルは `noRakuten: true` で公式サイトのボタン）
- `snowshoe/` … スノーシュー比較（https://hikaku2happy.com/snowshoe/）
  - `data.js` … 商品データ（出典URL・大きさ・適合荷重・ヒールリフト・ペアの重さ・価格の確認日つき）　`app.js` … 比較表・しぼりこみ・並び替え・各商品の説明
- `neckwarmer/` … ネックウォーマー・ニット帽（登山・雪遊び）比較（https://hikaku2happy.com/neckwarmer/）
  - `data.js` … 商品データ（種類・素材・重さ・出典URL・価格の確認日つき）　`app.js` … 比較表・しぼりこみ・並び替え・各商品の説明（楽天にないモデルは `noRakuten: true` で公式サイトのボタン）
- `winterpower/` … 冬キャンプのポータブル電源・電気毛布比較（https://hikaku2happy.com/winterpower/）
  - `data.js` … 電源・電気毛布のデータ（出典URLつき）　`app.js` … 比較表・早見表・各商品の購入ボタン
- `stove/` … キャンプ用の小型石油ストーブ比較（https://hikaku2happy.com/stove/）
  - `data.js` … ストーブのデータ（出典URL・メーカーが認める使用場所つき）　`app.js` … 比較表・並び替え・使用場所の表・各商品の購入ボタン
- `present/` … 登山・キャンプ好きへのプレゼント比較（5千円〜1万円）（https://hikaku2happy.com/present/）
  - `data.js` … 商品データ（出典URL・価格の確認日つき）　`app.js` … 比較表・しぼりこみ・各商品の購入ボタン
- `fukubukuro/` … 2027年アウトドア福袋まとめ（https://hikaku2happy.com/fukubukuro/）
  - `data.js` … 福袋のデータ（中身・販売期間・価格・出典URL・確認日つき）　`app.js` … 比較表・しぼりこみ・並び替え・各福袋の購入ボタン
  - 季節限定のページです。販売が終わった福袋は `status` を「販売終了」に直すか、ページごと非公開にしてください。
- `style.css` … 全ページ共通のデザイン
- `about.html` … 運営者情報・免責事項・広告について

## アフィリエイトリンクの入れ方
各ページの `data.js` の各商品にある `links` の `""` の中にURLを貼るだけです。

```js
links: { amazon: "https://amzn.to/xxxx", rakuten: "https://hb.afl.rakuten.co.jp/xxxx", a8: "" }
```

楽天が空のままの場合は、楽天の検索ページへのリンクが表示されます。Amazonが空のままの場合は、Amazonボタンを出しません（もしも経由のAmazon提携が通ったら、リンクを入れると表示されます）。

## Cloudflare Pages の設定
- フレームワーク：なし（None）
- ビルドコマンド：空欄
- 出力ディレクトリ：`/`（空欄でも可）

## 商品画像の入れ方
`headlamp/img/`・`tent/img/`・`sleepingbag/img/`・`sleepingmat/img/`・`downjacket/img/`・`trailpack/img/` に `<商品id>.webp`（例：`nitecore-ut27.webp`）を置くと、比較表とスマホ用カードに自動で表示されます。画像がない商品は薄いアイコンが出ます。
- おすすめ：正方形 800×800px、WebP、1枚100KB以下
- ダウンジャケット（`downjacket/data.js`）は、楽天の「商品リンク」で作ったHTMLを商品の `rakutenHtml: `…`` にそのまま貼るだけで、商品画像と楽天ボタンのリンクが自動で入ります。または、楽天の「商品リンク」ツールで出てくる画像URLを `image: "https://thumbnail.image.rakuten.co.jp/..."` と貼るだけでも表示できます。楽天の画像は自動で楽天のアフィリエイトリンクつきになります（そのとき `links.rakuten` に同じ商品のURLを貼ってください）。
- メーカーやショップの写真は無断で使わない（自分で撮った写真、楽天・Amazonの公式リンクツールの画像、自分で生成した画像を使う）

## 楽天アフィリエイト
`headlamp/app.js`・`tent/app.js`・`sleepingbag/app.js`・`sleepingmat/app.js`・`downjacket/app.js`・`trailpack/app.js` の `RAKUTEN_AFF_ID` にIDが入っています。楽天ボタンはすべて自動でアフィリエイトリンクになります。`data.js` の `links.rakuten` に商品ごとのリンクを貼った場合はそちらが優先されます。
楽天で取り扱いのない商品は `noRakuten: true` と `official`（公式サイトURL）を設定すると、楽天ボタンの代わりに「公式サイト」ボタンが出ます。
