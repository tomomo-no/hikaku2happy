// 登山・キャンプ好きへのプレゼント（5千円〜1万円）のデータ
// ・数字はメーカー公式ページの値です。出典は src に、確認日は CHECKED。
// ・わからないものは null（表では「未確認」）。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・image は楽天の「商品リンク」と同じ形の画像URL（楽天のアフィリエイトリンクで囲んで表示）。
const CHECKED = "2026年12月2日";

const GIFTS = [
  {
    id: "thermos-ffx-502",
    genre: "ボトル",
    brand: "サーモス",
    name: "山専用ボトル FFX-502（0.5L）",
    weight: 280,
    weightNote: "ボディリング・ソコカバーを外すと約260g",
    spec: "保温効力 77℃以上（6時間）",
    spec2: "容量 0.5L／保冷効力 10℃以下（6時間）",
    price: 6600,
    priceType: "official",
    priceDate: "2026-12-23",
    priceSrc: "https://www.thermos.jp/product/detail/ffx-502.html",
    priceNote: "楽天の店では5,714円（送料別・12月2日時点）",
    listPrice: 6600,
    point: "冬の山で温かい飲み物をのむための、登山者向けのステンレスボトル。",
    tags: ["冬山", "定番"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a38310e.b540bd8a.5a38310f.5e58f415/?me_id=1264309&item_id=10642398&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fhimaraya%2Fcabinet%2F0000001324b%2F0000001324209_r1_01.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a38310e.b540bd8a.5a38310f.5e58f415/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhimaraya%2F0000001324209%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" },
    search: "サーモス 山専用ボトル FFX-502",
    src: [
      { label: "サーモス公式 FFX-502", url: "https://www.thermos.jp/product/detail/ffx-502.html" }
    ]
  },
  {
    id: "goalzero-micro-flash",
    genre: "ランタン",
    brand: "ゴールゼロ",
    name: "ライトハウスマイクロフラッシュ",
    weight: 68,
    weightNote: null,
    spec: "最大150ルーメン",
    spec2: "IPX6／USB充電 約3.5時間／最大170時間（いちばん暗い設定）",
    price: 5280,
    priceType: "ref",
    priceDate: "2026-12-02",
    priceNote: "送料無料",
    listPrice: null,
    point: "手のひらサイズの充電式ランタン。テントの中に吊るしたり、懐中電灯としても使えます。",
    tags: ["軽量", "充電式"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10074123&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem239%2Fitem_g37004_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fg37004%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" },
    search: "ゴールゼロ ライトハウスマイクロフラッシュ",
    src: [
      { label: "Goal Zero公式（英語）", url: "https://goalzero.com/products/lighthouse-micro-flash-usb-rechargeable-lantern" }
    ]
  },
  {
    id: "nitecore-nu25-mct-ul",
    genre: "ヘッドランプ",
    brand: "ナイトコア",
    name: "NU25 MCT UL",
    weight: 47,
    weightNote: "ヘッドバンド・ホルダー込み",
    spec: "最大400ルーメン",
    spec2: "IP66／内蔵充電池（USB-C）／最大45時間",
    price: 8580,
    priceType: "official",
    priceDate: "2026-12-23",
    priceSrc: "https://highmount-store.jp/view/item/000000002729",
    listPrice: null,
    point: "47gと軽い充電式ヘッドランプ。光の色を切り替えられます。",
    tags: ["軽量", "充電式"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131cb1.9d84deb8.5a131cb2.8f608943/?me_id=1205477&item_id=10051013&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyoshikip2%2Fcabinet%2Fir20251022%2Fnc42520_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131cb1.9d84deb8.5a131cb2.8f608943/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyoshikip2%2Fnc42520%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" },
    search: "ナイトコア NU25 MCT UL",
    src: [
      { label: "NITECORE公式（英語）", url: "https://www.nitecore.com/product/nu25ul" }
    ]
  },
  {
    id: "bd-spot",
    genre: "ヘッドランプ",
    brand: "ブラックダイヤモンド",
    name: "スポット",
    weight: 86,
    weightNote: null,
    spec: "最大450ルーメン",
    spec2: "IPX7／単4電池×3本 または 別売の充電池 BD1500／最大200時間",
    price: 8800,
    priceType: "official",
    priceDate: "2026-11-20",
    priceSrc: "https://www.bluesheep.co.jp/store/r/r3010",
    listPrice: null,
    point: "乾電池でも使える定番ヘッドランプ。水に強いIPX7です。",
    tags: ["定番", "乾電池OK"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10025972&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem272%2Fitem_b17001_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fb17001%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" },
    search: "ブラックダイヤモンド スポット ヘッドランプ",
    src: [
      { label: "Black Diamond公式（英語）", url: "https://eu.blackdiamondequipment.com/products/spot-headlamp" }
    ]
  },
  {
    id: "smartwool-thermal-gaiter",
    genre: "ウェア小物",
    brand: "スマートウール",
    name: "サーマルメリノ リバーシブルネックゲイター",
    weight: null,
    weightNote: null,
    spec: "メリノウール100%",
    spec2: "ワンサイズ／裏返して2通りの柄で使える",
    specNote: "素材はショップの商品ページの表記（メーカー公式ページは未確認）",
    price: 5170,
    priceType: "ref",
    priceDate: "2026-12-02",
    priceSrc: "https://item.rakuten.co.jp/canpanera/s43139/",
    priceNote: "送料無料",
    listPrice: null,
    point: "首に巻く筒形のネックウォーマー。厚手のメリノウールを二重にしています。",
    tags: ["サイズ選び不要", "冬"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10062603&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem270%2Fitem_s43139_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fs43139%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" },
    search: "スマートウール サーマルメリノ リバーシブルネックゲイター",
    src: [
      { label: "楽天のリンク先ショップの商品ページ（素材）", url: "https://item.rakuten.co.jp/canpanera/s43139/" }
    ]
  },
  {
    id: "snowpeak-mg-143",
    genre: "食器",
    brand: "スノーピーク",
    name: "チタンシングルマグ 450 MG-143",
    weight: 70,
    weightNote: null,
    spec: "容量 450ml",
    spec2: "チタン製／φ86.2×91.5mm",
    price: 3520,
    priceType: "official",
    priceDate: "2026-10-15",
    priceSrc: "https://ec.snowpeak.co.jp/item/SNP0117A0185",
    listPrice: null,
    point: "軽いチタンのマグカップ。予算5千円より安いので、ほかの物と組み合わせやすいです。",
    tags: ["5千円未満", "軽量"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a383122.30e9b40a.5a383123.14eca0da/?me_id=1421232&item_id=10000181&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fsnowpeak-official%2Fcabinet%2Fnewthumb202403_p%2Fmg-143_p5.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a383122.30e9b40a.5a383123.14eca0da/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fsnowpeak-official%2Fmg-143%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" },
    search: "スノーピーク チタンシングルマグ 450",
    src: [
      { label: "スノーピーク公式ショップ（楽天）", url: "https://item.rakuten.co.jp/snowpeak-official/mg-143/" }
    ]
  }
];
