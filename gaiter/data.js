// 雪道・雪山用ゲイター（スパッツ）のデータ
// ・数字はメーカー・日本の正規代理店の公式ページ（公式オンラインストア）の値です。出典は src に。確認日は 2026年12月17日。
//   シートゥサミット＝ブルーシープ（2026年9月からの代理店）、アウトドアリサーチ＝エイアンドエフ、ファイントラック＝ファイントラック公式。
// ・height はゲイターの高さ（丈・cm）。サイズで変わるものは heightNote に。公式ページにないものは null（表では「未確認」）。
// ・weight は公式ページに書かれている重さ（g）。どの公式ページも「片足か両足（1組）か」を書いていないため、weightNote にそう書いています。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・level は当サイトでまとめた目安：low＝雪の低山・凍った登山道（チェーンスパイクと）　snow＝雪のハイク・スノーシュー　alpine＝アイゼンを使う雪山
// ・モンベルは公式サイトが不正アクセスの件で12月8日から使えず、数字を確認できないため、今回は入れていません。
//   ザ・ノース・フェイス（ゴールドウイン）とイスカは、公式ページを開けず数字を確認できなかったため、今回は入れていません。
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
//   12月18日時点、6モデルとも楽天の「商品リンク」で作ったリンクと画像を入れています（ショップ価格はコメント。price はショップ価格で上書きしない）。
const CHECKED = "2026年12月17日";

const BLUESHEEP = "ブルーシープ オンラインストア（シートゥサミット日本代理店）";

const GAITERS = [
  {
    id: "or-rocky-mountain-low-2",
    brand: "アウトドアリサーチ",
    name: "ロッキーマウンテン ローゲイター2",
    search: "アウトドアリサーチ ロッキーマウンテン ローゲイター2",
    level: "low",
    use: "雪の少ない低山・ぬかるみ",
    length: "ショート",
    height: 23.5,
    heightNote: "S・M 23.5cm／L 24.5cm",
    waterproof: "耐水（PUコーティング）",
    material: "420デニール PUコーティング パッククロス（ナイロン100%）",
    weight: 165,
    weightNote: "片足か両足かの記載なし",
    sizes: "S／M／L（メンズ）",
    price: 8800,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://aandfstore.com/products/19846363",
    point: "足首まわりだけをおおう、丈23.5cmほどの短いゲイターです。6モデルの中でいちばん軽く、くるぶしの雪や泥・小石が靴に入るのを防ぎます。",
    tags: ["最軽量", "ショート"],
    pros: ["165gと、6モデルの中でいちばん軽い", "短いので、つけていても足が動かしやすい", "面ファスナー（マジックテープ）で、つけ外しが簡単"],
    cons: ["丈が短く、すねまで雪に埋まるような深い雪には向かない", "防水の膜は入っておらず「耐水」。長い時間ぬれた雪の中を歩くとしみることがある", "アイゼン（爪の長いすべり止め）を使う雪山向けではない"],
    forWho: "雪の少ない低山や凍った登山道を、チェーンスパイクで歩く人。春〜秋のぬかるみや小石よけにも使いたい人。",
    src: [
      { label: "エイアンドエフ公式ストア（ロッキーマウンテン ローゲイター2）", url: "https://aandfstore.com/products/19846363" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：8,800円（税込、送料無料）（2026/12/18時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b1431a1.453ae383.5b1431a2.09668b72/?me_id=1262611&item_id=10009962&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fgreenzone%2Fcabinet%2Fit10102725%2F101027252160.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b1431a1.453ae383.5b1431a2.09668b72/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fgreenzone%2F101027252160%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "sts-overland-gaiter",
    brand: "シートゥサミット",
    name: "オーバーランドゲイター ST82622",
    search: "シートゥサミット オーバーランドゲイター ST82622",
    level: "snow",
    use: "雪のハイク・低山",
    length: "ロング",
    height: 40.5,
    heightNote: "Mサイズ（S 38cm〜XL 44.5cm）",
    waterproof: "撥水（防水の膜なし）",
    material: "上部：450Dポリエステル／下部：1000Dナイロン",
    weight: 225,
    weightNote: "Mサイズ（S 210g〜XL 260g）・片足か両足かの記載なし",
    sizes: "S（EU37〜40）／M（EU39〜42）／L（EU41〜45）／XL（EU43〜47）",
    price: 7150,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.bluesheep.co.jp/store/g/gST82622001/",
    point: "上位モデル（アルパインEvac）と同じくらいの大きさで、防水透湿の生地を省いて価格をおさえたロングゲイターです。6モデルの中でいちばん手ごろです。",
    tags: ["安い", "ロング"],
    pros: ["7,150円と、6モデルの中でいちばん手ごろ", "すねまでおおうロング丈で、雪が入りにくい", "いたみやすい靴底のストラップは取り外して交換できる"],
    cons: ["防水透湿の膜（水を通さず、汗の湿気は逃がす膜）は入っていない。撥水のみ", "代理店の説明に、アイゼンへの対策（補強など）は書かれていない", "重さは片足か両足かの記載なし"],
    forWho: "はじめてのロングゲイターを手ごろに買いたい人。雪の低山ハイクやスノーシューで、雪が靴に入るのを防ぎたい人。",
    src: [
      { label: BLUESHEEP + "（オーバーランドゲイター）", url: "https://www.bluesheep.co.jp/store/g/gST82622001/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：7,150円（税込、送料無料）（2026/12/18時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131cb1.9d84deb8.5a131cb2.8f608943/?me_id=1205477&item_id=10047465&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyoshikip2%2Fcabinet%2Fsukeneko5%2Fss_ogator_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131cb1.9d84deb8.5a131cb2.8f608943/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyoshikip2%2Fssogator%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "or-rocky-mountain-high-2",
    brand: "アウトドアリサーチ",
    name: "ロッキーマウンテンハイゲイター2",
    search: "アウトドアリサーチ ロッキーマウンテンハイゲイター2",
    level: "snow",
    use: "雪のハイク・スノーシュー",
    length: "ロング",
    height: 40.5,
    heightNote: "Mサイズ（S 40cm〜XL 42cm）",
    waterproof: "耐水（PUコーティング）",
    material: "420デニール PUコーティング パッククロス（ナイロン100%）",
    weight: 220,
    weightNote: "片足か両足かの記載なし",
    sizes: "S／M／L／XL（メンズ）。ウィメンズもあり",
    price: 9900,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://aandfstore.com/products/19846360",
    point: "代理店が「寒い時期のスノーシューハイキング」などをあげている、ロング丈の定番ゲイターです。1万円以下で、軽さ（220g）もまずまずです。",
    tags: ["スノーシュー", "ロング"],
    pros: ["1万円以下のロング丈", "220gと、ロング丈の中では軽め", "スノーシューや泥の多い春のトレイルなど、使える場面が広い（代理店の説明）"],
    cons: ["防水の膜は入っておらず「耐水」", "代理店があげる用途に、アイゼンを使う雪山は入っていない", "12月17日時点、公式ストアの表示に「在庫なし」とサイズ別の「在庫あり」が混ざっていて、在庫は要確認"],
    forWho: "雪の低山ハイクやスノーシューで使いたい人。春〜秋の泥や小石よけにも1つで使いたい人。",
    src: [
      { label: "エイアンドエフ公式ストア（ロッキーマウンテンハイゲイター2）", url: "https://aandfstore.com/products/19846360" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：9,900円（税込、送料無料）（2026/12/18時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10079647&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem228%2Fitem_o01138_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fo01138%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "sts-alpine-evac-gaiter",
    brand: "シートゥサミット",
    name: "アルパインEvacゲイター ST82627",
    search: "シートゥサミット アルパインEvacゲイター ST82627",
    level: "snow",
    use: "雪の中〜低山・スキーツアー",
    length: "ロング",
    height: 39.5,
    heightNote: "Mサイズ（S 38cm〜XL 44.5cm）",
    waterproof: "防水透湿（Evac）",
    material: "上部：Evac 70Dナイロン／下部：1000Dナイロン（内張りつき）",
    weight: 265,
    weightNote: "Mサイズ（S 250g〜XL 295g）・片足か両足かの記載なし",
    sizes: "S（EU37〜40）／M（EU39〜42）／L（EU41〜45）／XL（EU43〜47）",
    price: 10780,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.bluesheep.co.jp/store/g/gST82627001/",
    review: "/gaiter/review-sts-alpine.html",
    reviewNote: "旧モデル（eVent）を運営者が使ったレビュー",
    point: "防水透湿の生地「Evac」を使ったロングゲイターです。代理店は「中〜低山の使用に適している」としています。1万円台前半で、防水透湿のモデルを選びたい人に。",
    tags: ["防水透湿", "ロング"],
    pros: ["防水透湿の生地で、雪がとけてもしみにくく、むれにくい", "下の部分は1000Dナイロンで、すれに強い", "靴底のストラップは取り外して交換できる"],
    cons: ["265g（M）と、6モデルの中では重め", "代理店の説明は「中〜低山向け」。本格的な冬山ならアイゼン対策の補強があるモデルも検討を", "重さは片足か両足かの記載なし"],
    forWho: "雪の多い低山や、スキーツアー・スノーシューで、防水透湿のゲイターを1万円台前半で選びたい人。",
    src: [
      { label: BLUESHEEP + "（アルパインEvacゲイター）", url: "https://www.bluesheep.co.jp/store/g/gST82627001/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：10,780円（税込、送料別）（2026/12/18時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131cb1.9d84deb8.5a131cb2.8f608943/?me_id=1205477&item_id=10051558&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyoshikip2%2Fcabinet%2Fir20260305%2Fst82627_1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131cb1.9d84deb8.5a131cb2.8f608943/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyoshikip2%2Fst82627%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "or-classic-croc-gaiter",
    brand: "アウトドアリサーチ",
    name: "クラシック クロックゲイター",
    search: "アウトドアリサーチ クラシック クロックゲイター",
    level: "alpine",
    use: "アイゼンを使う雪山",
    length: "ロング",
    height: 43,
    heightNote: "メンズMサイズ（S 40cm〜XL 48cm）",
    waterproof: "防水透湿（GORE-TEX）",
    material: "上部：GORE-TEX 3レイヤー 70デニールナイロン／足首まわり：Cordura 1000デニールナイロン",
    weight: 289,
    weightNote: "メンズ（ウィメンズ252g）・片足か両足かの記載なし",
    sizes: "メンズ S／M／L／XL、ウィメンズ S／M／L",
    price: 14300,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://aandfstore.com/products/19846176",
    point: "ゴアテックス（防水透湿の生地）を使った雪山向けのロングゲイターです。代理店は、雪や雨の入りこみを防ぎ、クランポン（アイゼン）による破損を防ぐとしています。",
    tags: ["ゴアテックス", "雪山向け"],
    pros: ["ゴアテックスで、雪にも雨にも強い", "足首まわりはぶ厚い1000デニールのナイロンで、アイゼンの爪が当たっても破れにくい", "面ファスナーは手袋のままでも扱いやすい（代理店の説明）", "冬用の登山靴やプラスチックブーツにも対応"],
    cons: ["289g（メンズ）と、6モデルの中では重め", "14,300円と高め", "12月17日時点、公式ストアでは一部の色・サイズが在庫なし"],
    forWho: "アイゼンを使う冬山に行く人。丈夫さを重視して、長く使えるゲイターがほしい人。",
    src: [
      { label: "エイアンドエフ公式ストア（メンズ）", url: "https://aandfstore.com/products/19846176" },
      { label: "同（ウィメンズ）", url: "https://aandfstore.com/products/19846179" },
      { label: "アウトドアリサーチ日本公式（クロックゲイター特集・重さ）", url: "https://outdoorresearch.jp/featured/crocgaiters/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：14,300円（税込、送料無料）（2026/12/18時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10094184&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem194%2Fitem_o01269_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fo01269%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "finetrack-everbreath-alpine-gaiter",
    brand: "ファイントラック",
    name: "エバーブレスアルパインゲイター FAU0601",
    search: "ファイントラック エバーブレスアルパインゲイター FAU0601",
    level: "alpine",
    use: "アイゼンを使う雪山",
    length: "ロング",
    height: null,
    heightNote: "",
    waterproof: "防水透湿（エバーブレス）",
    material: "本体：112デニール 4WAYストレッチナイロン（エバーブレス）／補強部：1000デニール66ナイロン",
    weight: 220,
    weightNote: "片足か両足かの記載なし",
    sizes: "Regular／Large",
    price: 17600,
    priceType: "official",
    priceDate: "2026-12-17",
    priceSrc: "https://www.finetrack.com/c/accessory/acce-gaiter/FAU0601",
    point: "日本のメーカー・ファイントラックの雪山用ロングゲイターです（日本製）。外側の引っかかりやすい留め具を減らして、アイゼンを引っかけて転ぶリスクをへらす作りです。",
    tags: ["日本製", "雪山向け"],
    pros: ["外側に出っぱりが少なく、アイゼンを引っかけにくい", "前は幅の広い面ファスナーで、手袋のままつけ外しできる", "アイゼンや岩に当たりやすい所を1000デニールのナイロンで補強", "生地がのびるので、動きやすい"],
    cons: ["17,600円と、6モデルの中でいちばん高い", "丈（高さ）は公式ページに記載なし（未確認）", "サイズはRegularとLargeの2つだけ。靴に合うか、サイズ表で確認を"],
    forWho: "アイゼンを使う冬山に行く人。手袋のままの着脱のしやすさや、引っかけにくさを重視する人。",
    src: [
      { label: "ファイントラック公式ストア（FAU0601）", url: "https://www.finetrack.com/c/accessory/acce-gaiter/FAU0601" },
      { label: "ファイントラック公式（開発コンセプト・装着方法）", url: "https://www.finetrack.com/products/goods/everbreath-alpine-gaiter/" }
    ],
    // 楽天の「商品リンク」から作ったリンクと画像。リンク先ショップの価格：17,600円（税込、送料無料）（2026/12/18時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b1431ed.d0197980.5b1431ee.ca597216/?me_id=1297372&item_id=10002440&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fchamonix%2Fcabinet%2Ff%2F000000001015-02.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b1431ed.d0197980.5b1431ee.ca597216/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fchamonix%2Ffau0601%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];
