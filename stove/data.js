// キャンプ用 小型石油ストーブのデータ
// ・数字はメーカー公式ページ・公式の取扱説明書の値です。出典は src に、確認日は 2026年12月3日（価格は12月4日）。
// ・わからないものは null（表では「未確認」）。
// ・price は「楽天のリンク先ショップの表示価格（税込・送料無料表示）」2026年12月4日時点。セール・クーポン適用後の価格ではありません。
//   リンク先がない商品は、メーカー希望小売価格を使う（tomoの方針 2026/12/4）。希望小売価格はコメントで残しています。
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
    price: 20900,
    priceNote: "楽天：トヨトミストア（公式）・色により価格差あり",
    // メーカー希望小売価格（公式サイト）：19,800円（2026/12/03確認）。リンク先がない場合はこちらを使う
    point: "8機種の中でいちばん手ごろな価格（楽天のリンク先）。前に熱を送る「反射式」で、座っている人の正面が暖まりやすい形です。",
    tags: ["安い", "反射式"],
    src: [
      { label: "トヨトミ公式（製品ページ）", url: "https://www.toyotomi.jp/gear-mission/gearmission-product/rs-ge23" },
      { label: "トヨトミ公式（取扱説明書PDF）", url: "https://www.toyotomi.jp/manual/operation/RS-GE23.pdf" }
    ],
    links: { amazon: "", rakuten: "https://item.rakuten.co.jp/toyotomi-homeplus/rs-ge23/" }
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
    price: 36300,
    priceNote: "楽天：トヨトミストア（公式）・色により価格差あり",
    // メーカー希望小売価格（公式サイト）：35,200円（2026/12/03確認）。リンク先がない場合はこちらを使う
    point: "8機種の中でいちばん軽い5.9kgで、燃焼時間もいちばん長い約20時間。まわり全体を暖める「対流式」です。",
    tags: ["軽い", "長く燃える"],
    src: [
      { label: "トヨトミ公式（製品ページ）", url: "https://www.toyotomi.jp/gear-mission/gearmission-product/rr-ger25" },
      { label: "トヨトミ公式（取扱説明書PDF）", url: "https://www.toyotomi.jp/manual/operation/RR-GER25.pdf" }
    ],
    links: { amazon: "", rakuten: "https://item.rakuten.co.jp/toyotomi-homeplus/100797/" }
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
    price: 42900,
    priceNote: "楽天：トヨトミストア（公式）・色により価格差あり",
    // メーカー希望小売価格（公式サイト）：41,800円（2026/12/03確認）。リンク先がない場合はこちらを使う
    point: "8機種の中でいちばんパワーが大きい6.66kW。そのぶん11kgと重く、灯油の減りも早めです。",
    tags: ["パワー大", "大きい"],
    src: [
      { label: "トヨトミ公式（製品ページ）", url: "https://www.toyotomi.jp/gear-mission/gearmission-product/ks-ge67" },
      { label: "トヨトミ公式（取扱説明書PDF）", url: "https://www.toyotomi.jp/manual/operation/KS-GE67.pdf" }
    ],
    links: { amazon: "", rakuten: "https://item.rakuten.co.jp/toyotomi-homeplus/ks-ge67-g/" }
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
    price: 34900,
    priceNote: "楽天：ナチュラム キャンプ専門店（ダークグリーン）",
    // メーカー希望小売価格（公式サイト）：36,800円（2026/12/03確認）。リンク先がない場合はこちらを使う
    point: "幅35.5cmと小さめで、6.3kg。メーカーが「この条件ならテント内で使える」と、はっきり書いている機種です。",
    tags: ["小さめ", "テント条件あり"],
    src: [
      { label: "キャプテンスタッグ公式（コラボ特設ページ）", url: "https://www.captainstag.net/captain_stag_corona.html" },
      { label: "コロナ公式（テント内で使用するときの取扱説明書PDF）", url: "https://www.corona.co.jp/outfield/stovetent-safety/pdf/operating-instructions.pdf" }
    ],
    links: { amazon: "", rakuten: "https://item.rakuten.co.jp/naturum-outdoor/3445792/" }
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
    priceNote: "楽天：キャプテンスタッグ公式ストア・色により価格差あり",
    // メーカー希望小売価格（公式サイト）：35,800円（2026/12/03確認）。リンク先がない場合はこちらを使う
    point: "5.14kWのパワーで、大きめのシェルターやファミリー向け。SZ-32CSと同じく、テント内で使う条件がはっきり書かれています。",
    tags: ["パワー大", "テント条件あり"],
    src: [
      { label: "キャプテンスタッグ公式（製品ページ）", url: "https://www.captainstag.net/products/U-1240.html" },
      { label: "キャプテンスタッグ公式（コラボ特設ページ）", url: "https://www.captainstag.net/captain_stag_corona.html" }
    ],
    links: { amazon: "", rakuten: "https://item.rakuten.co.jp/captainstagstore/4560464291605/" }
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
    priceNote: "楽天：Snow Peak 公式",
    // メーカー希望小売価格（公式サイト）：52,580円（2026/12/03確認）。リンク先がない場合はこちらを使う
    point: "高さ34cmの低い形で、天板で煮炊きもできる「石油こんろ」。ロースタイルのキャンプに合わせやすいです。",
    tags: ["煮炊きできる", "低い"],
    src: [
      { label: "スノーピーク公式オンラインストア", url: "https://ec.snowpeak.co.jp/item/SNP0117A0153" }
    ],
    links: { amazon: "", rakuten: "https://item.rakuten.co.jp/snowpeak-official/kh-002bk/" }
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
    price: 43450,
    priceNote: "楽天：ナチュラム キャンプ専門店",
    // メーカー希望小売価格（公式サイト）：66,000円（2026/12/03確認）。リンク先がない場合はこちらを使う
    point: "まわりがガラスで、青い炎がぐるりと見えるデザイン。上で煮炊きもできます。",
    tags: ["炎が見える", "煮炊きできる"],
    src: [
      { label: "ロゴス公式（製品ページ）", url: "https://www.logos.ne.jp/products/info/11153" }
    ],
    links: { amazon: "", rakuten: "https://item.rakuten.co.jp/naturum-outdoor/9971223/" }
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
    priceNote: "楽天：アルパカプラス ストア（公式）・専用バッグ付き",
    // メーカー希望小売価格（公式サイト）：29,920円（2026/12/03確認）。リンク先がない場合はこちらを使う
    point: "3.0kWで小さめの形。持ち運び用の専用バッグがついて約3万円と、手に取りやすい価格です。",
    tags: ["バッグ付き", "手ごろ"],
    src: [
      { label: "アルパカプラス公式（商品の特徴）", url: "https://alpaca-japan.co.jp/pages/detail-stove" }
    ],
    links: { amazon: "", rakuten: "https://item.rakuten.co.jp/skms/ts77ncbs/" }
  }
];
