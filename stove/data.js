// キャンプ用 小型石油ストーブのデータ
// ・数字はメーカー公式ページ・公式の取扱説明書の値です。出典は src に、確認日は 2026年12月3日（価格の確認日は商品ごとの priceDate）。
// ・わからないものは null（表では「未確認」）。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・place は「メーカーが使ってよいとしている場所」。公式ページ・取扱説明書の文をもとに短くまとめています。
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
const CHECKED = "2026年12月4日";

const STOVES = [
  {
    id: "toyotomi-rs-ge23",
    brand: "トヨトミ GEAR MISSION",
    name: "RS-GE23（反射式）",
    search: "トヨトミ RS-GE23",
    type: "反射式",
    kw: 2.25,
    kwNote: "2.25〜1.91kW",
    hours: "約16.4〜19.4時間",
    hoursMax: 19.4,
    tank: 3.6,
    weight: 6.6,
    size: "高さ44.6×幅42.2×奥行33.0cm",
    ignition: "電子点火（単2電池4本・別売）",
    safety: "対震自動消火装置／給油時消火装置",
    room: "木造6畳・コンクリート8畳まで",
    place: "説明書に「風のあたる場所や屋外では使用しないでください」。テントでの使用の記載はなし",
    placeShort: "屋外は禁止（テントの記載なし）",
    price: 19800,
    priceType: "official",
    priceDate: "2026-12-03",
    priceSrc: "https://www.toyotomi.jp/gear-mission/gearmission-product/rs-ge23",
    priceNote: "楽天の店では20,900円〜（12月23日時点）",
    point: "8機種の中でいちばん手ごろな価格（公式価格）。前に熱を送る「反射式」で、座っている人の正面が暖まりやすい形です。",
    tags: ["安い", "反射式"],
    src: [
      { label: "トヨトミ公式（製品ページ）", url: "https://www.toyotomi.jp/gear-mission/gearmission-product/rs-ge23" },
      { label: "トヨトミ公式（取扱説明書PDF）", url: "https://www.toyotomi.jp/manual/operation/RS-GE23.pdf" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：20,900円～（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f4297.2392b22e.5b5f4298.307e9eda/?me_id=1388595&item_id=10000180&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Ftoyotomi-homeplus%2Fcabinet%2F12332993%2Fimgrc0109602656.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f4297.2392b22e.5b5f4298.307e9eda/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftoyotomi-homeplus%2Frs-ge23%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "toyotomi-rr-ger25",
    brand: "トヨトミ GEAR MISSION",
    name: "RR-GER25（対流式・赤熱）",
    search: "トヨトミ RR-GER25",
    type: "対流式",
    kw: 2.54,
    kwNote: null,
    hours: "約20.2時間",
    hoursMax: 20.2,
    tank: 4.9,
    weight: 5.9,
    size: "高さ48.0×幅38.8×奥行38.8cm",
    ignition: "電子点火（単2電池4本・別売）",
    safety: "対震自動消火装置／2重タンク",
    room: "木造7畳・コンクリート9畳まで",
    place: "説明書に「風のあたる場所や屋外では使用しないでください」。テントでの使用の記載はなし",
    placeShort: "屋外は禁止（テントの記載なし）",
    price: 35200,
    priceType: "official",
    priceDate: "2026-12-03",
    priceSrc: "https://www.toyotomi.jp/gear-mission/gearmission-product/rr-ger25",
    priceNote: "楽天の店では36,300円〜（12月23日時点）",
    point: "8機種の中でいちばん軽い5.9kgで、燃焼時間もいちばん長い約20時間。まわり全体を暖める「対流式」です。",
    tags: ["軽い", "長く燃える"],
    src: [
      { label: "トヨトミ公式（製品ページ）", url: "https://www.toyotomi.jp/gear-mission/gearmission-product/rr-ger25" },
      { label: "トヨトミ公式（取扱説明書PDF）", url: "https://www.toyotomi.jp/manual/operation/RR-GER25.pdf" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：36,300円～（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f4297.2392b22e.5b5f4298.307e9eda/?me_id=1388595&item_id=10000093&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Ftoyotomi-homeplus%2Fcabinet%2F12325369%2F12325376%2F12442288%2Fimgrc0125485327.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f4297.2392b22e.5b5f4298.307e9eda/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftoyotomi-homeplus%2F100797%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "toyotomi-ks-ge67",
    brand: "トヨトミ GEAR MISSION",
    name: "KS-GE67（対流式・大型）",
    search: "トヨトミ KS-GE67",
    type: "対流式",
    kw: 6.66,
    kwNote: null,
    hours: "約9.7時間",
    hoursMax: 9.7,
    tank: 6.3,
    weight: 11,
    size: "高さ58.3×幅48.2×奥行48.2cm",
    ignition: "電子点火（単2電池4本・別売）",
    safety: "対震自動消火装置／2重タンク",
    room: "木造17畳・コンクリート24畳まで",
    place: "説明書に「風のあたる場所や屋外では使用しないでください」。テントでの使用の記載はなし",
    placeShort: "屋外は禁止（テントの記載なし）",
    price: 41800,
    priceType: "official",
    priceDate: "2026-12-03",
    priceSrc: "https://www.toyotomi.jp/gear-mission/gearmission-product/ks-ge67",
    priceNote: "楽天の店では42,900円〜（12月23日時点）",
    point: "8機種の中でいちばんパワーが大きい6.66kW。そのぶん11kgと重く、灯油の減りも早めです。",
    tags: ["パワー大", "大きい"],
    src: [
      { label: "トヨトミ公式（製品ページ）", url: "https://www.toyotomi.jp/gear-mission/gearmission-product/ks-ge67" },
      { label: "トヨトミ公式（取扱説明書PDF）", url: "https://www.toyotomi.jp/manual/operation/KS-GE67.pdf" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：42,900円～（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f4297.2392b22e.5b5f4298.307e9eda/?me_id=1388595&item_id=10000016&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Ftoyotomi-homeplus%2Fcabinet%2F12325369%2F12325376%2F14245189%2Fks-ge67-b.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f4297.2392b22e.5b5f4298.307e9eda/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftoyotomi-homeplus%2Fks-ge67-g%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "cs-corona-sz-32cs",
    brand: "キャプテンスタッグ×コロナ",
    name: "石油ストーブ SZ-32CS",
    search: "キャプテンスタッグ コロナ SZ-32CS",
    type: "対流式",
    kw: 3.19,
    kwNote: null,
    hours: "約12.3時間",
    hoursMax: 12.3,
    tank: 3.8,
    weight: 6.3,
    size: "高さ47.5×幅35.5×奥行35.5cm",
    ignition: "点火用ライター（別途必要）",
    safety: "対震自動消火装置",
    room: null,
    place: "屋内のほか、キャプテンスタッグの限定テント（UA-47・UA-46など）と、条件を満たすテント内で使用可。屋外・風のあたる場所は不可",
    placeShort: "屋内・条件つきでテント内",
    price: 36800,
    priceType: "official",
    priceDate: "2026-12-03",
    priceSrc: "https://www.captainstag.net/captain_stag_corona.html",
    priceNote: "楽天の店では33,120円（12月23日時点）",
    point: "幅35.5cmと小さめで、6.3kg。メーカーが「この条件ならテント内で使える」と、はっきり書いている機種です。",
    tags: ["小さめ", "テント条件あり"],
    src: [
      { label: "キャプテンスタッグ公式（コラボ特設ページ）", url: "https://www.captainstag.net/captain_stag_corona.html" },
      { label: "コロナ公式（テント内で使用するときの取扱説明書PDF）", url: "https://www.corona.co.jp/outfield/stovetent-safety/pdf/operating-instructions.pdf" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：33,120円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f4315.561b5789.5b5f4316.17b2a843/?me_id=1366411&item_id=10688691&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fnaturum-outdoor%2Fcabinet%2Fgoods%2F034457%2F92_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f4315.561b5789.5b5f4316.17b2a843/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fnaturum-outdoor%2F3445792%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "cs-corona-sl-51csa",
    brand: "キャプテンスタッグ×コロナ",
    name: "石油ストーブ SL-51CSA",
    search: "キャプテンスタッグ コロナ SL-51CSA",
    type: "対流式",
    kw: 5.14,
    kwNote: null,
    hours: "約12.0時間",
    hoursMax: 12.0,
    tank: 6.0,
    weight: 9.9,
    size: "高さ55.3×幅46.0×奥行46.0cm",
    ignition: "電池点火（単1電池2本・別売）",
    safety: "対震自動消火装置",
    room: null,
    place: "屋内のほか、キャプテンスタッグの限定テント（UA-47・UA-46など）と、条件を満たすテント内で使用可。屋外・風のあたる場所は不可",
    placeShort: "屋内・条件つきでテント内",
    price: 35800,
    priceType: "official",
    priceDate: "2026-12-03",
    priceSrc: "https://www.captainstag.net/products/U-1240.html",
    point: "5.14kWのパワーで、大きめのシェルターやファミリー向け。SZ-32CSと同じく、テント内で使う条件がはっきり書かれています。",
    tags: ["パワー大", "テント条件あり"],
    src: [
      { label: "キャプテンスタッグ公式（製品ページ）", url: "https://www.captainstag.net/products/U-1240.html" },
      { label: "キャプテンスタッグ公式（コラボ特設ページ）", url: "https://www.captainstag.net/captain_stag_corona.html" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：35,800円～（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f4331.b96e0e6b.5b5f4332.6cb41032/?me_id=1381706&item_id=10007446&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcaptainstagstore%2Fcabinet%2F11271012%2F14432697%2F4560464291605_5p.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f4331.b96e0e6b.5b5f4332.6cb41032/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcaptainstagstore%2F4560464291605%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "snowpeak-takudo",
    brand: "スノーピーク",
    name: "タクード KH-002BK",
    search: "スノーピーク タクード KH-002BK",
    type: "石油こんろ（煮炊き用）",
    kw: 2.15,
    kwNote: null,
    hours: "約15時間",
    hoursMax: 15,
    tank: 3.1,
    weight: 6,
    size: "高さ34.0×幅38.0×奥行38.0cm",
    ignition: "点火棒（マッチ等）",
    safety: "対震自動消火装置（しん降下式）",
    room: null,
    place: "スノーピーク製のシェルター・2ルームシェルター内のみ。テント内・タープ内は不可",
    placeShort: "スノーピークのシェルター内のみ",
    price: 52580,
    priceType: "official",
    priceDate: "2026-12-23",
    priceSrc: "https://ec.snowpeak.co.jp/item/SNP0117A0153",
    point: "高さ34cmの低い形で、天板で煮炊きもできる「石油こんろ」。ロースタイルのキャンプに合わせやすいです。",
    tags: ["煮炊きできる", "低い"],
    src: [
      { label: "スノーピーク公式オンラインストア", url: "https://ec.snowpeak.co.jp/item/SNP0117A0153" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：52,580円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a383122.30e9b40a.5a383123.14eca0da/?me_id=1421232&item_id=10000891&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fsnowpeak-official%2Fcabinet%2Fnewthumb202403_p%2Fkh-002bk_p5.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a383122.30e9b40a.5a383123.14eca0da/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fsnowpeak-official%2Fkh-002bk%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "logos-panorama",
    brand: "ロゴス×アラジン",
    name: "パノラマストーブクッカー 81060081",
    search: "ロゴス パノラマストーブクッカー 81060081",
    type: "石油こんろ（煮炊き用）",
    kw: 2.4,
    kwNote: null,
    hours: "約17.8時間",
    hoursMax: 17.8,
    tank: 4.1,
    weight: 8.3,
    size: "高さ47.7×幅42.6×奥行42.6cm",
    ignition: "マッチ点火", // 取扱説明書の仕様（2026/12/4 tomo提供）
    safety: "対震自動消火装置",
    room: "7〜9畳（11.5〜15.0㎡）",
    place: "ロゴスのテント「ドゥーブルシリーズ（ROSYを除く）」以外のテント・シェルターでは使用不可",
    placeShort: "ロゴス ドゥーブルシリーズ内のみ",
    price: 66000,
    priceType: "official",
    priceDate: "2026-12-03",
    priceSrc: "https://www.logos.ne.jp/products/info/11153",
    priceNote: "楽天の店では43,450円（12月23日時点）",
    point: "まわりがガラスで、青い炎がぐるりと見えるデザイン。上で煮炊きもできます。",
    tags: ["炎が見える", "煮炊きできる"],
    src: [
      { label: "ロゴス公式（製品ページ）", url: "https://www.logos.ne.jp/products/info/11153" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：43,450円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f4315.561b5789.5b5f4316.17b2a843/?me_id=1366411&item_id=10726830&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fnaturum-outdoor%2Fcabinet%2Fgoods%2F099712%2F23_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f4315.561b5789.5b5f4316.17b2a843/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fnaturum-outdoor%2F9971223%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "alpaca-ts-77nc",
    brand: "アルパカプラス",
    name: "ストーブ TS-77NC（専用バッグ付）",
    search: "アルパカプラス TS-77NC",
    type: "対流式",
    kw: 3.0,
    kwNote: null,
    hours: "約10時間",
    hoursMax: 10,
    tank: 3.7,
    weight: 6.6,
    size: "高さ42.0×幅35.0×奥行35.0cm",
    ignition: "点火用ライターまたはマッチ", // アルパカプラス公式の製品詳細（2026/12/4 tomo確認）
    safety: "対震自動消火装置",
    room: "13〜17㎡",
    place: "公式ページにテント内・屋外での使用についての記載なし（未確認）。取扱説明書で確認してください",
    placeShort: "未確認",
    price: 29920,
    priceType: "official",
    priceDate: "2026-12-03",
    priceSrc: "https://alpaca-japan.co.jp/pages/detail-stove",
    point: "3.0kWで小さめの形。持ち運び用の専用バッグがついて約3万円と、手に取りやすい価格です。",
    tags: ["バッグ付き", "手ごろ"],
    src: [
      { label: "アルパカプラス公式（商品の特徴）", url: "https://alpaca-japan.co.jp/pages/detail-stove" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：29,920円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f43cc.cdac26d9.5b5f43cd.149b0c3d/?me_id=1431698&item_id=10000005&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fskms%2Fcabinet%2F13209799%2F13209807%2Fset-4color-bed-title.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f43cc.cdac26d9.5b5f43cd.149b0c3d/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fskms%2Fts77ncbs%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];
