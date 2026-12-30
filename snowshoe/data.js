// スノーシューのデータ
// ・数字はメーカー・日本の正規代理店の公式ページ（公式オンラインストア）の値です。出典は src に。確認日は 2026年12月21日。
//   モンベル（モンベル製品と、モンベルが日本で扱う ATLAS〔アトラス〕）＝モンベル公式オンラインショップ、MSR＝モチヅキ（日本代理店）。
// ・size は「幅×長さ（cm）」。サイズ違いがあるモデルは sizesNote に。
// ・load は適合荷重（体重＋服や荷物の重さの目安）。公式ページにないものは null（表では「未確認」）。
// ・weight はペア（両足）の重さ（g）。どのモデルも公式ページに「ペア」と書かれています。
// ・heelLift はヒールリフト（登りでかかとを支える台）。公式ページに記載がないものは null（表では「記載なし」）。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・level は当サイトでまとめた目安：flat＝平らな雪原・林道　hike＝雪のハイク・ゆるい登り　mountain＝急な斜面のある雪山
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
//   12月21日時点、6モデルとも楽天の検索で出品があることを確認しています。商品リンクと画像は12月23日に、モンベルをのぞく5モデルに入れました。モンベルは12月30日に追加（楽天は1店のみ・公式より高い）。
const CHECKED = "2026年12月21日";

const MB = "モンベル公式オンラインショップ";
const MOT = "モチヅキ（MSR日本代理店）公式";

const SNOWSHOES = [
  {
    id: "montbell-alpine-snowshoe-56",
    brand: "モンベル",
    name: "アルパイン スノーシュー 56",
    search: "モンベル アルパイン スノーシュー 56 1134317",
    level: "hike",
    use: "雪のハイク・林の中",
    size: "20×56cm",
    sizesNote: "大きい「66」もあり（21,000円・1.935kg）",
    load: "〜68kg",
    heelLift: "あり",
    binding: "エラストマー（ゴムのような素材）のハーネス",
    frame: "アルミ合金フレーム／デッキ：1000デニールポリエステル（TPUコート）／クリート：マンガン鋼",
    weight: 1800,
    price: 19800,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1134317",
    point: "アルミのフレームに布のデッキを張った、昔ながらの形のスノーシューです。6モデルの中でいちばん手ごろで、ヒールリフトもついています。",
    tags: ["いちばん安い", "ヒールリフト"],
    pros: ["19,800円と、6モデルの中でいちばん手ごろ", "登りで楽になるヒールリフトつき", "T型のフレームで、斜面を横切るときもすべりにくい（メーカーの説明）", "ハーネスが水を吸いにくく、平らにたためるので重ねて持ち運びやすい"],
    cons: ["1.80kg（ペア）と、6モデルの中でいちばん重い", "適合荷重は〜68kg。体重と荷物を合わせて重い人は「66」を検討", "楽天では、公式より高いショップしか見つからない（12月30日時点）"],
    forWho: "はじめてのスノーシューを、2万円以内で選びたい人。雪の林の散策や、ゆるい登りのある雪のハイクに行く人。",
    src: [
      { label: MB + "（アルパイン スノーシュー 56 #1134317）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1134317" },
      { label: MB + "（スノーシュー一覧・66の価格と重さ）", url: "https://webshop.montbell.jp/goods/list.php?category=1059000" }
    ],
    // 楽天のリンク先ショップの価格：24,090円（2026/12/30時点）。公式価格（19,800円）より高いことを cons に書いています。
    image: "https://hbb.afl.rakuten.co.jp/hgb/5bb363f9.62843428.5bb363fa.ae4a91c1/?me_id=1298974&item_id=10005524&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fairwel%2Fcabinet%2Fshohin13%2F13814964%2F1134317.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5bb363f9.62843428.5bb363fa.ae4a91c1/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fairwel%2F1134317%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "atlas-helium-trail",
    brand: "ATLAS（アトラス）",
    name: "ヘリウム TRAIL 23／26",
    search: "ATLAS ヘリウム TRAIL スノーシュー",
    level: "hike",
    use: "軽さ重視の雪のハイク",
    size: "20×59cm（23）",
    sizesNote: "26：22×66cm・1.55kg・68〜100kg",
    load: "36〜72kg（23）",
    heelLift: "あり",
    binding: "ラップバインディング（水を吸わない素材で、着脱がかんたん）",
    frame: "穴あきの樹脂デッキ（フレームとデッキが一体）",
    weight: 1400,
    price: 27500,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1831952",
    priceNote: "23・26とも同じ価格",
    point: "樹脂を一体で作ったデッキに穴をあけて軽くしたモデルです。23は1.40kg（ペア）と、6モデルの中でいちばん軽く、ヒールリフトもついています。",
    tags: ["いちばん軽い", "ヒールリフト"],
    pros: ["1.40kg（23・ペア）と、6モデルの中でいちばん軽い", "ヒールリフトつきで、登りの負担がへる", "デッキの裏に雪がたまりにくい形（メーカーの説明）", "体重に合わせて23と26の2サイズから選べる"],
    cons: ["27,500円と、2万円台後半", "バインディングはストラップ式。BOA（ダイヤル式）のMTNより、締め直しに手間がかかる", "急な斜面が多いなら、つめ（クランポン）を強くした上位モデルのMTNも検討を"],
    forWho: "軽さを重視して、雪のハイクやゆるい登りを楽しみたい人。体力に自信がなく、足の重さを少しでもへらしたい人。",
    src: [
      { label: MB + "（ヘリウム TRAIL 23 #1831952）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1831952" },
      { label: MB + "（ヘリウム TRAIL 26 #1831953）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1831953" },
      { label: "モンベル スノーシューカタログ（幅の数字）", url: "https://webshop.montbell.jp/catalog/pdf/snowshoe2024.pdf" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：27,500円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f40c9.3f5edc82.5b5f40ca.68a5befd/?me_id=1203829&item_id=10020654&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Frakuzanso%2Fcabinet%2Fwinter%2Fat1831952.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f40c9.3f5edc82.5b5f40ca.68a5befd/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Frakuzanso%2Fat1831952%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "msr-evo",
    brand: "MSR",
    name: "EVO（エボ）",
    search: "MSR EVO 40022 スノーシュー",
    level: "flat",
    use: "登りの少ない道（代理店の説明）",
    size: "21×56cm",
    sizesNote: "別売りの「EVOテイル」をつけると長くできる",
    load: "〜80kg",
    heelLift: null,
    binding: "パラグライドバインディング（ベルトで締めるタイプ）",
    frame: "射出成形のプラスチックデッキ（フレームとデッキが一体）",
    weight: 1640,
    price: 31900,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://e-mot.co.jp/product/40022/",
    point: "代理店が「登りの少ないスノーシュートレッキングに適したモデル」としている、MSRの基本のモデルです。プラスチックのデッキは丈夫で、別売りのテイルで長さを足せます。",
    tags: ["平らな道向け", "テイル対応"],
    pros: ["1,640g（ペア）と軽め", "プラスチック一体のデッキで、じょうぶ（代理店の説明）", "別売りのEVOテイルをつけると、深い雪で浮きやすくなる"],
    cons: ["代理店の説明は「登りの少ない」道向け。急な登りには向かない", "日本の代理店のページに、ヒールリフトの記載がない", "12月21日時点、代理店の公式ストアでは在庫切れの表示"],
    forWho: "雪原の散歩や、平らな林道を歩く人。じょうぶさを重視して、長く使えるものがほしい人。",
    src: [
      { label: MOT + "（EVO）", url: "https://e-mot.co.jp/product/40022/" },
      { label: MOT + "（スノーシュー一覧・税込価格）", url: "https://e-mot.co.jp/msr/snowshoes/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：31,900円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10001152&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem139%2Fitem_m11003_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fm11003%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "atlas-helium-mtn",
    brand: "ATLAS（アトラス）",
    name: "ヘリウム MTN 23／26",
    search: "ATLAS ヘリウム MTN スノーシュー",
    level: "mountain",
    use: "急な登り・軽さも重視",
    size: "20×59cm（23）",
    sizesNote: "26：22×66cm・1.52kg・68〜100kg",
    load: "36〜72kg（23）",
    heelLift: "あり",
    binding: "ラップマウンテンバインディング（BOAダイヤルで締める）",
    frame: "穴あきの樹脂デッキ（フレームとデッキが一体）",
    weight: 1410,
    price: 39600,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1831937",
    priceNote: "23・26とも同じ価格",
    point: "ヘリウムシリーズの山向けモデルです。ダイヤルを回すだけで締められるBOAのバインディングと、つかむ力の強いつめ（クランポン）がついています。",
    tags: ["軽い", "BOAダイヤル"],
    pros: ["1.41kg（23・ペア）と、山向けモデルなのに軽い", "BOAダイヤルで、手袋のままでも締めやすい", "ヒールリフトつきで、急な登りが楽になる", "23と26の2サイズ"],
    cons: ["39,600円と高め", "平らな雪原の散歩だけなら、ここまでの性能はいらないことが多い", "26でも幅22cmと、細身のモデルより幅が広い"],
    forWho: "急な斜面のある雪山にも行きたい人。軽さとバインディングの使いやすさの両方がほしい人。",
    src: [
      { label: MB + "（ヘリウム MTN 23 #1831937）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1831937" },
      { label: MB + "（ヘリウム MTN 26 #1831938）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1831938" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：39,600円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af85b.67102d70.5a1af85c.5571f1e4/?me_id=1305728&item_id=10020276&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fheimat-berg%2Fcabinet%2Fatlas%2Fatl229003_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af85b.67102d70.5a1af85c.5571f1e4/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fheimat-berg%2Fatl229003%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "msr-evo-explore",
    brand: "MSR",
    name: "EVOエクスプローラー",
    search: "MSR EVOエクスプローラー 40029",
    level: "hike",
    use: "初級〜中級（代理店の説明）",
    size: "21×56cm",
    sizesNote: "女性用もあり（41,800円）。別売りの「EVOテイル」に対応",
    load: "〜80kg",
    heelLift: "あり",
    binding: "パラダイムバインディング（のびるメッシュ＋バックル2つ）",
    frame: "射出成形のプラスチックデッキ（フレームとデッキが一体）",
    weight: 1712,
    price: 42900,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://e-mot.co.jp/product/40029/",
    point: "EVOのデッキに、手袋のままでも調整しやすいバインディングと、ヒールリフトをつけたモデルです。代理店は「初級から中級」向けとしています。",
    tags: ["ヒールリフト", "テイル対応"],
    pros: ["手袋のままでも調整しやすいバインディング（代理店の説明）", "ヒールリフトつきで、登りが楽になる（MSR本社の公式ページ）", "別売りのEVOテイルで長さを足せる", "女性用もある"],
    cons: ["42,900円と高め", "1,712g（ペア）と、樹脂デッキのモデルの中では重め", "12月21日時点、代理店の公式ストアでは在庫切れ（12月22日から出荷の表示）"],
    forWho: "平らな道だけでなく、ゆるい登りのある雪のハイクにも行きたい人。手袋のままの着脱のしやすさを重視する人。",
    src: [
      { label: MOT + "（EVOエクスプローラー）", url: "https://e-mot.co.jp/product/40029/" },
      { label: MOT + "（スノーシュー一覧・税込価格）", url: "https://e-mot.co.jp/msr/snowshoes/" },
      { label: "MSR本社（Cascade Designs）公式（ヒールリフトの有無）", url: "https://cascadedesigns.com/products/evo-explore-snowshoes" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：42,900円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f412a.f8e03ec2.5b5f412b.56b2fc40/?me_id=1219097&item_id=10005816&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Flanc%2Fcabinet%2F07486339%2Fevoexm.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f412a.f8e03ec2.5b5f412b.56b2fc40/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flanc%2F40029%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "atlas-range-mtn",
    brand: "ATLAS（アトラス）",
    name: "レンジ MTN 22／26",
    search: "ATLAS レンジ MTN スノーシュー",
    level: "mountain",
    use: "凸凹や斜面を横切る所",
    size: "18×56cm（22）",
    sizesNote: "26：20×66cm・1.83kg・54〜91kg",
    load: "34〜68kg（22）",
    heelLift: "あり",
    binding: "ラップバインディング＋BOAダイヤル",
    frame: "T型断面のアルミフレーム（ノコギリの刃のような形）／インフィニティデッキ",
    weight: 1720,
    price: 55000,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1831943",
    priceNote: "22・26とも同じ価格",
    point: "アルミのフレームで作った、山を歩くための上位モデルです。メーカーは、レンジシリーズでいちばんつかむ力が強いつめで、凸凹や斜面を横切るときも強いとしています。",
    tags: ["雪山向け", "BOAダイヤル"],
    pros: ["フレームのノコギリの刃のような形とつめで、斜面を横切るときもすべりにくい（メーカーの説明）", "BOAダイヤルで締めやすい", "ヒールリフトつき"],
    cons: ["55,000円と、6モデルの中でいちばん高い", "1.72kg（22・ペア）と、樹脂のヘリウムより重い", "はじめての雪のハイクだけなら、性能を持てあますことが多い"],
    forWho: "急な斜面や凸凹の多い雪山を歩く人。長く本格的に使えるスノーシューがほしい人。",
    src: [
      { label: MB + "（レンジ MTN 22 #1831943）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1831943" },
      { label: MB + "（スノーシュー一覧・レンジ MTN 26の価格と重さ）", url: "https://webshop.montbell.jp/goods/list.php?category=1059000" },
      { label: "モンベル スノーシューカタログ（レンジ MTN 26の大きさと適合荷重）", url: "https://webshop.montbell.jp/catalog/pdf/snowshoe2024.pdf" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：55,000円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af8aa.6931722c.5a1af8ab.87547cf2/?me_id=1335342&item_id=10772598&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fwestwebstore%2Fcabinet%2Fitem_images%2F702800%2F702891-702892.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af8aa.6931722c.5a1af8ab.87547cf2/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fwestwebstore%2F702891-702892%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];
