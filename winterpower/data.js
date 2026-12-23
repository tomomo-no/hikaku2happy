// 冬キャンプ用ポータブル電源・電気毛布のデータ
// ・数字はメーカー公式ページ、またはメーカー発表を伝えたニュース記事の値です。出典は src に、確認日は 2026年11月24日。
// ・わからないものは null（表では「未確認」）。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
const CHECKED = "2026年11月24日";

const POWERS = [
  {
    id: "ecoflow-river3plus",
    brand: "EcoFlow",
    name: "RIVER 3 Plus",
    search: "EcoFlow RIVER 3 Plus",
    wh: 286,
    output: 600,
    surge: "最大900W",
    weight: 4.7,
    size: "23.4×23.2×14.6 cm",
    battery: "リン酸鉄リチウム",
    cycles: "3,000回（初期容量の80%を維持）",
    charge: "約60分（AC）",
    warranty: null,
    ports: "AC×3／USB-C×1 ほか",
    price: 39800,
    priceType: "official",
    priceDate: "2026-12-23",
    priceSrc: "https://jp.ecoflow.com/collections/portable-power-stations",
    point: "4.7kgと軽く、片手で運べるサイズ。電気毛布1枚を「寝る前〜夜中」に使うくらいの容量です。",
    tags: ["軽い", "ソロ向け"],
    src: [
      { label: "BE-PAL（メーカー発表の仕様）", url: "https://www.bepal.net/archives/669477" },
      { label: "デジカメWatch（2024/11/21）", url: "https://dc.watch.impress.co.jp/docs/news/1640824.html" }
    ],
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "jackery-1000new",
    // 2026-12-23：楽天の公式ショップの商品が V2 に変わっていたため、1000 New（1070Wh）から 1000 New V2 に書きかえ。
    brand: "Jackery",
    name: "ポータブル電源 1000 New V2",
    search: "Jackery ポータブル電源 1000 New V2",
    wh: 1024,
    output: 1500,
    surge: "3000W",
    weight: 10.6,
    size: "31.4×20.1×23.35 cm",
    battery: "リン酸鉄リチウム",
    cycles: "4,000回（工場出荷時の約70%を維持）",
    charge: "約73分（AC）／最短約47分（緊急充電モード）",
    warranty: "3年（製品登録で最長5年）",
    ports: "AC×3／USB-C×2（100W・30W）／USB-A×1／シガー×1",
    price: 129800, // 公式ストア（jackery.jp）にはV2の販売ページがない（2026-12-23確認）
    priceType: "ref",
    priceDate: "2026-12-23",
    priceSrc: "https://item.rakuten.co.jp/jackery-japan/n-p-10001000-bkor-jk2/",
    point: "1000Whクラスでは軽めの10.6kg。名前が似た「1000 New」「1000 New V3」もあるので、買う前に型番（JE-1000F）を確認してください。",
    tags: ["1000Whクラス", "軽め"],
    src: [
      { label: "Jackery公式ヘルプセンター（2026/12/23確認）", url: "https://helpcenter.jackery.com/hc/ja/articles/59748914917275-%E3%83%9D%E3%83%BC%E3%82%BF%E3%83%96%E3%83%AB%E9%9B%BB%E6%BA%90-1000-New-V2%E5%95%86%E5%93%81%E6%83%85%E5%A0%B1" },
      { label: "Jackery公式（V3の発表、2026/7/24）", url: "https://www.jackery.jp/blogs/news/jackery-news20260724" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：129,800円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f808c.3171afaf.5b5f808d.a4c7f07d/?me_id=1374756&item_id=10000025&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fjackery-japan%2Fcabinet%2F09901844%2F09902090%2Fimgrc0101134139.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f808c.3171afaf.5b5f808d.a4c7f07d/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjackery-japan%2Fn-p-10001000-bkor-jk2%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "anker-c1000gen2",
    brand: "Anker",
    name: "Solix C1000 Gen 2",
    search: "Anker Solix C1000 Gen 2",
    wh: 1024,
    output: 1550,
    surge: "2300W",
    weight: 11.3,
    size: "38.4×20.8×24.4 cm",
    battery: "リン酸鉄リチウム",
    cycles: "4,000回以上（初期容量の80%まで）",
    charge: "約54分（超急速充電モード）",
    warranty: "最大5年（公式ストア会員）",
    ports: "AC×5／USB-C×3 ほか",
    price: 129900,
    priceType: "official",
    priceDate: "2026-12-23",
    priceSrc: "https://www.ankerjapan.com/products/a1763",
    point: "充電がとても速く、出発前の1時間で満タンにしやすいモデル。旧モデルの「C1000（1056Wh）」と名前が似ているので注意。",
    tags: ["1000Whクラス", "充電が速い"],
    src: [
      { label: "Anker公式", url: "https://www.ankerjapan.com/products/a1763" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：129,900円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f43a6.aa0332a0.5b5f43a7.cbae5205/?me_id=1294713&item_id=10002336&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fanker%2Fcabinet%2Ftmb%2Fa1%2Fa17635z1_normal.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f43a6.aa0332a0.5b5f43a7.cbae5205/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fanker%2Fa1763%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "ecoflow-delta3plus",
    brand: "EcoFlow",
    name: "DELTA 3 Plus",
    search: "EcoFlow DELTA 3 Plus",
    wh: 1024,
    output: 1500,
    surge: "3000W（サージ）",
    weight: 12.5,
    size: "39.8×20.0×28.4 cm",
    battery: "リン酸鉄リチウム",
    cycles: "4,000回以上（初期容量の80%を維持）",
    charge: "約56分（AC）",
    warranty: "5年",
    ports: "全13口（シガーソケット含む）",
    price: 149600,
    priceType: "official",
    priceDate: "2026-12-23",
    priceSrc: "https://jp.ecoflow.com/collections/portable-power-stations",
    point: "出力口が13個と多く、電気毛布2枚＋スマホ＋ランタンなどを同時につなぎやすいモデル。4台の中ではいちばん重いです。",
    tags: ["1000Whクラス", "口が多い"],
    src: [
      { label: "EcoFlow公式", url: "https://www.ecoflow.com/jp/delta-3-series-portable-power-station" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：149,600円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f45bc.cd459a7a.5b5f45bd.7e16ff98/?me_id=1398835&item_id=10000000&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fecoflow%2Fcabinet%2F14386678%2F14386681%2Fd3p.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f45bc.cd459a7a.5b5f45bd.7e16ff98/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fecoflow%2Fefdelta1300-jp%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];

const BLANKETS = [
  {
    id: "iris-ehb-1813-t",
    brand: "アイリスオーヤマ",
    name: "電気かけしき毛布 EHB-1813-T",
    search: "アイリスオーヤマ 電気毛布 EHB-1813-T",
    type: "掛け敷き",
    size: "188×130 cm",
    watt: 55,
    timer: null,
    wash: "洗える（商品名に記載）",
    power: "AC100V",
    price: 5980,
    priceType: "ref",
    priceDate: "2026-11-24",
    priceNote: "アイリスオーヤマ公式の楽天店",
    point: "55Wとワット数が小さめで、ポータブル電源の減りをおさえやすい1枚。温度は無段階で調節できます。",
    tags: ["低ワット", "安い"],
    src: [{ label: "アイリスオーヤマ公式", url: "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/electric-blanket/threshold-blankets/hang-lay-blankets/" }],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：5,382円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f43ca.f8f2dd9b.5b5f43cb.1d2688b5/?me_id=1358201&item_id=10130659&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Firisplaza-r%2Fcabinet%2Fjishahin32%2F517280.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f43ca.f8f2dd9b.5b5f43cb.1d2688b5/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Firisplaza-r%2F517280%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "iris-ehb-fr1813b-dt",
    brand: "アイリスオーヤマ",
    name: "電気かけしき毛布 EHB-FR1813B-DT",
    search: "アイリスオーヤマ 電気毛布 EHB-FR1813B-DT",
    type: "掛け敷き",
    size: "188×130 cm",
    watt: 60,
    timer: null,
    wash: null,
    power: "AC100V",
    price: 9380,
    priceType: "ref",
    priceDate: "2026-11-24",
    priceNote: "アイリスオーヤマ公式の楽天店",
    point: "メーカーの目安では「弱」で1時間あたり約0.7円（20℃の部屋）。弱で使えば消費電力はかなり小さくなります。",
    tags: ["掛け敷き"],
    src: [{ label: "アイリスオーヤマ公式", url: "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/electric-blanket/threshold-blankets/hang-lay-blankets/" }],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：8,080円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f43ca.f8f2dd9b.5b5f43cb.1d2688b5/?me_id=1358201&item_id=10130660&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Firisplaza-r%2Fcabinet%2Fweb11%2Fimgrc0103973017.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f43ca.f8f2dd9b.5b5f43cb.1d2688b5/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Firisplaza-r%2F517281%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "panasonic-db-u12t",
    brand: "パナソニック",
    name: "電気しき毛布 DB-U12T",
    search: "パナソニック 電気しき毛布 DB-U12T",
    type: "敷き",
    size: "140×80 cm",
    watt: null,
    timer: null,
    wash: "洗える",
    power: "AC100V",
    price: null,
    priceNote: "公式ストアで価格を確認できず",
    point: "体の下に敷くシングルサイズ。寝袋の下に敷くと、地面からの冷えを防ぎやすいです。",
    tags: ["敷き", "コンパクト"],
    src: [{ label: "パナソニック公式（電気毛布の一覧）", url: "https://panasonic.jp/danbo/electric-blanket.html" }],
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "powerarq-blanket",
    brand: "PowerArQ（加島商事）",
    name: "Electric Blanket",
    search: "PowerArQ 電気毛布",
    type: "掛け敷き",
    size: "180×100 cm",
    watt: 55,
    timer: "8時間で自動オフ",
    wash: "洗える",
    power: "AC100V",
    price: 15400,
    priceType: "official",
    priceDate: "2026-12-23",
    priceSrc: "https://powerarq.com/products/pa-eb101855w8",
    point: "ポータブル電源で使うことを考えたアウトドア向けの毛布。柄がキャンプ向きで、8時間で自動的に切れます。",
    tags: ["アウトドア向け", "自動オフ"],
    src: [
      { label: "BE-PAL（2024/1/24）", url: "https://www.bepal.net/archives/385304" },
      { label: "BE-PAL", url: "https://www.bepal.net/archives/272119" }
    ],
    // 楽天の「商品リンク」から取り出したリンク。リンク先ショップの価格：15,400円（税込、送料無料）（2026/12/23時点）
    // 商品画像に「No.1」「30%OFF」の文字があるため、画像は入れていません。
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f462e.e2cb1188.5b5f462f.9013dd76/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkashima-tokeiten%2Fpa-eb101855w8%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];
