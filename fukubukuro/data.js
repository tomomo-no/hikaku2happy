// 2027年 アウトドア福袋まとめのデータ
// ・価格・中身・販売期間は、販売しているショップ（メーカー公式ショップ・楽天のショップ）のページに出ていた内容です。
//   出典は src に、確認日は CHECKED。わからないものは null（表では「未確認」）。
// ・price は税込。送料・支払い方法などは priceNote に書きます。
// ・listPrice は「ショップが出している希望小売価格の合計」。listLabel にその呼び方を書きます（ショップの表示をそのまま使い、こちらで計算はしない）。
// ・status は確認日時点の販売状況。福袋は売り切れが早いので、更新のときは必ず確認日も直してください。
// ・noRakuten: true は楽天で売っていない福袋（official のURLで「公式ショップ」ボタンを出します）。
// ・priceFrom: true は「〜」をつけて表示（種類によって価格がちがう福袋）。
// ・deadline は表の「締切が近い順」の並び替え用（"YYYY-MM-DD"。終了日の記載がないものは null）。
const CHECKED = "2026年12月17日";

const BAGS = [
  {
    id: "logos-solo-sleep",
    genre: "キャンプ道具",
    brand: "ロゴス",
    name: "寝具SOLOセット（福袋2027）",
    where: "楽天（ロゴスショップ公式楽天市場店）",
    open: true,
    contents: ["丸洗いサウンドリーシュラフ・-2（適正温度 -2℃まで・約2.4kg）", "55セルフインフレートマット・SOLO（厚さ約5.5cm・約2kg）", "セルフインフレート まくら（約235g）"],
    period: "数量限定（終了日の記載なし）",
    delivery: "記載なし",
    deadline: null,
    status: "販売中",
    price: 15000,
    priceNote: "送料無料",
    listPrice: 21340,
    listLabel: "メーカー希望小売価格",
    caution: ["寝袋とマットで合わせて約4.4kg。車で行くキャンプ向けで、登山には重い"],
    tags: ["中身公開", "寝袋"],
    links: { rakuten: "https://item.rakuten.co.jp/logosshop/lgs90067/" },
    search: "ロゴス 福袋 2027 寝具SOLOセット",
    src: [
      { label: "ロゴスショップ公式楽天市場店 商品ページ（価格・中身・重さ）", url: "https://item.rakuten.co.jp/logosshop/lgs90067/" },
      { label: "ロゴスショップ公式楽天市場店 福袋2027一覧", url: "https://www.rakuten.co.jp/logosshop/contents/luckybag-2027" }
    ]
  },
  {
    id: "logos-takibi",
    genre: "キャンプ道具",
    brand: "ロゴス",
    name: "the ピラミッドTAKIBI XL たき火セット（福袋2027）",
    where: "楽天（ロゴスショップ公式楽天市場店）",
    open: true,
    contents: ["LOGOS the ピラミッドTAKIBI XL（たき火台・約5.4kg）", "ファイヤーラック XL", "ピラミッドSPネット XL（焼き網2枚）", "ピラミッド・保護カバー XL", "たき火・BBQ ヒートブロックマット"],
    period: "数量限定（終了日の記載なし）",
    delivery: "記載なし",
    deadline: null,
    status: "販売中",
    price: 20000,
    priceNote: "送料無料",
    listPrice: 31988,
    listLabel: "メーカー希望小売価格",
    caution: ["たき火台が大きめのXLサイズ。ソロだと持て余すことも"],
    tags: ["中身公開", "たき火"],
    links: { rakuten: "https://item.rakuten.co.jp/logosshop/lgs12083/" },
    search: "ロゴス 福袋 2027 ピラミッドTAKIBI XL たき火セット",
    src: [
      { label: "ロゴスショップ公式楽天市場店 商品ページ（価格・中身・重さ）", url: "https://item.rakuten.co.jp/logosshop/lgs12083/" }
    ]
  },
  {
    id: "coleman-xebio-mens",
    genre: "ウェア",
    brand: "コールマン",
    name: "2027年新春福袋 メンズ4点（ゼビオ）",
    where: "楽天（SuperSportsXEBIO楽天市場支店）",
    open: false,
    contents: ["ボアフリースジャケット", "スウェットパーカー", "スウェットパンツ", "天竺ロンT", "（色・柄は届くまでわかりません）"],
    period: "数量限定（終了日の記載なし）",
    delivery: "12月24日以降のお届け",
    deadline: null,
    status: "販売中（M・L・LL）",
    price: 11000,
    priceNote: "送料無料・クレジットカードのみ",
    listPrice: null,
    listLabel: null,
    caution: ["返品・交換・キャンセルはできない", "クーポン・ギフト包装は使えない"],
    tags: ["メンズ", "ウェア"],
    links: { rakuten: "https://item.rakuten.co.jp/supersportsxebio/109360142011/" },
    search: "コールマン 2027年新春福袋 メンズ 4点",
    src: [
      { label: "SuperSportsXEBIO楽天市場支店 商品ページ", url: "https://item.rakuten.co.jp/supersportsxebio/109360142011/" }
    ]
  },
  {
    id: "gregory-xebio",
    genre: "バッグ",
    brand: "グレゴリー",
    name: "2027年新春福袋 3点（ゼビオ）",
    where: "楽天（SuperSportsXEBIO楽天市場支店）",
    open: false,
    contents: ["バックパック（ブラック）", "ほか2点（中身はショップのページに書かれていません）"],
    period: "数量限定（終了日の記載なし）",
    delivery: "2027年1月1日以降のお届け",
    deadline: null,
    status: "販売中",
    price: 22000,
    priceNote: "送料無料・クレジットカードのみ",
    listPrice: null,
    listLabel: null,
    caution: ["バックパックの型・容量は未確認", "返品・交換・キャンセルはできない"],
    tags: ["バッグ", "おまかせ"],
    links: { rakuten: "https://item.rakuten.co.jp/supersportsxebio/109368542011/" },
    search: "グレゴリー 2027年新春福袋 3点",
    src: [
      { label: "SuperSportsXEBIO楽天市場支店 商品ページ", url: "https://item.rakuten.co.jp/supersportsxebio/109368542011/" }
    ]
  },
  {
    id: "tnf-kobeya-47000",
    genre: "ウェア",
    brand: "ザ・ノース・フェイス",
    name: "コーベヤ 2027福袋 メンズ 4万7千円福袋",
    where: "楽天（KOBEYA SPORTS WEB SHOP）",
    open: false,
    contents: ["ダウン 1点", "フリースパンツ 1点", "半袖Tシャツ 1点", "ソックス（2足組） 1点", "ステッカー 1点", "（色・アイテムは選べません）"],
    period: "2027年1月4日 23:59まで",
    delivery: "12月21日以降に順次発送",
    deadline: "2027-01-04",
    status: "販売中（M・L）。XLは売り切れ",
    price: 47000,
    priceNote: "送料無料",
    listPrice: 76000,
    listLabel: "ショップ表示の「相当額」",
    caution: ["この中ではいちばん高い", "注文が多いと、注文後でも在庫切れの連絡が来ることがある（ショップの注意書き）"],
    tags: ["メンズ", "ダウン入り"],
    links: { rakuten: "https://item.rakuten.co.jp/kobeya-sp/27-fukubukuro-1/" },
    search: "コーベヤ 2027福袋 ザ・ノース・フェイス メンズ",
    src: [
      { label: "KOBEYA SPORTS WEB SHOP（楽天）商品ページ", url: "https://item.rakuten.co.jp/kobeya-sp/27-fukubukuro-1/" }
    ]
  },
  {
    id: "coleman-official-sleep",
    genre: "キャンプ道具",
    brand: "コールマン",
    name: "年末福袋 寝袋セット（公式オンラインショップ）",
    where: "コールマン公式オンラインショップのみ",
    open: true,
    contents: ["マルチレイヤーコットンバッグ × 2個"],
    period: "12月23日 11:00まで（数量限定）",
    delivery: "記載なし",
    deadline: "2026-12-23",
    status: "販売中",
    price: 13200,
    priceNote: "5,500円以上で送料無料",
    listPrice: 30800,
    listLabel: "希望小売価格",
    caution: ["寝袋2個なので、1人で使うなら1つ余る", "1人1回2点まで。お客様都合の返品・交換はできない"],
    tags: ["中身公開", "寝袋"],
    noRakuten: true,
    official: "https://ec.coleman.co.jp/category/LUCKY_BAG/LB2612A.html",
    links: {},
    search: "",
    src: [
      { label: "コールマン公式オンラインショップ 寝袋セット", url: "https://ec.coleman.co.jp/category/LUCKY_BAG/LB2612A.html" },
      { label: "コールマン公式オンラインショップ 福袋一覧（販売期間）", url: "https://ec.coleman.co.jp/category/LUCKY_BAG/" }
    ]
  },
  {
    id: "coleman-official-cooker",
    genre: "キャンプ道具",
    brand: "コールマン",
    name: "年末福袋 ソロクッカーセット（公式オンラインショップ）",
    where: "コールマン公式オンラインショップのみ",
    open: true,
    contents: ["ファイアーストーム（シングルバーナー）", "パックアウェイソロクッカーセット"],
    period: "12月23日 11:00まで（数量限定）",
    delivery: "記載なし",
    deadline: "2026-12-23",
    status: "販売中",
    price: 12980,
    priceNote: "5,500円以上で送料無料",
    listPrice: 17380,
    listLabel: "希望小売価格",
    caution: ["ガス缶（燃料）は入っていない", "1人1回2点まで。お客様都合の返品・交換はできない"],
    tags: ["中身公開", "ソロ"],
    noRakuten: true,
    official: "https://ec.coleman.co.jp/category/LUCKY_BAG/LB2612C.html",
    links: {},
    search: "",
    src: [
      { label: "コールマン公式オンラインショップ ソロクッカーセット", url: "https://ec.coleman.co.jp/category/LUCKY_BAG/LB2612C.html" }
    ]
  },
  {
    id: "coleman-official-bbq",
    genre: "キャンプ道具",
    brand: "コールマン",
    name: "年末福袋 BBQセット（公式オンラインショップ）",
    where: "コールマン公式オンラインショップのみ",
    open: true,
    contents: ["クールスパイダープロ（レッド）", "3ウェイ バーベキューテーブルセット"],
    period: "12月23日 11:00まで（数量限定）",
    delivery: "記載なし",
    deadline: "2026-12-23",
    status: "販売中",
    price: 22220,
    priceNote: "5,500円以上で送料無料",
    listPrice: 27940,
    listLabel: "希望小売価格",
    caution: ["割引率は21%で、この中では控えめ", "商品画像のグリルはセットの物と違う（公式ページの注意書き）"],
    tags: ["中身公開", "BBQ"],
    noRakuten: true,
    official: "https://ec.coleman.co.jp/category/LUCKY_BAG/LB2612B.html",
    links: {},
    search: "",
    src: [
      { label: "コールマン公式オンラインショップ BBQセット", url: "https://ec.coleman.co.jp/category/LUCKY_BAG/LB2612B.html" }
    ]
  },
  {
    id: "coleman-official-family",
    genre: "キャンプ道具",
    brand: "コールマン",
    name: "年末福袋 ファミリーキャンプセット（公式オンラインショップ）",
    where: "コールマン公式オンラインショップのみ",
    open: true,
    contents: ["タフドーム Ⅵ/3025（グレージュ）", "テントシートセット/3025"],
    period: "12月23日 11:00まで（数量限定）",
    delivery: "記載なし",
    deadline: "2026-12-23",
    status: "販売中",
    price: 46200,
    priceNote: "5,500円以上で送料無料",
    listPrice: 60170,
    listLabel: "希望小売価格",
    caution: ["家族用の大きいテント。設営は2人以上が安心", "1人1回2点まで。お客様都合の返品・交換はできない"],
    tags: ["中身公開", "テント"],
    noRakuten: true,
    official: "https://ec.coleman.co.jp/category/LUCKY_BAG/LB2612E.html",
    links: {},
    search: "",
    src: [
      { label: "コールマン公式オンラインショップ ファミリーキャンプセット", url: "https://ec.coleman.co.jp/category/LUCKY_BAG/LB2612E.html" }
    ]
  },
  {
    id: "dod-usa-2027",
    genre: "キャンプ道具",
    brand: "DOD",
    name: "うさ福袋2027（5種類）",
    where: "DOD公式の発表（販売場所はページに明記なし・未確認）",
    open: true,
    contents: ["ウェアM・L・XL：各 9,900円（ウェア3点＋サイズごとにちがうアイテム1点）", "ベース：29,700円（ベースアンドパッカーナ、キャンピングベッド2点、テーブル）", "ツクツク：49,500円（ツクツクベース、ヒレタープ、グランドシート、ポール）", "全種類にDODオリジナル特大トートバッグ付き"],
    period: "12月28日 12:00頃 〜 2027年1月5日 12:00",
    delivery: "記載なし",
    deadline: "2027-01-05",
    status: "まだ発売前",
    price: 9900,
    priceFrom: true,
    priceNote: "いちばん安いウェアの価格（税・送料込）。種類で 9,900〜49,500円",
    listPrice: null,
    listLabel: null,
    caution: ["12月28日までは買えない", "このほかに投票で決まる「大トリ」福袋あり（価格は未発表）"],
    tags: ["中身公開", "発売前"],
    noRakuten: true,
    official: "https://www.dod.camp/news/release/101952/",
    links: {},
    search: "",
    src: [
      { label: "DOD公式 ニュースリリース（2026年12月14日）", url: "https://www.dod.camp/news/release/101952/" }
    ]
  }
];
