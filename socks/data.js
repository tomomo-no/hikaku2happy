// 冬用ソックス（登山・雪遊び・冬キャンプ）のデータ
// ・数字はメーカー・日本の正規代理店の公式ページの値です。出典は src に。確認日は 2026年12月18日。
//   ファイントラック＝ファイントラック公式ストア、ダーンタフ＝ダーンタフ日本公式ブランドサイト（エイアンドエフ）、ロジャーエーガー＝ロジャーエーガー公式サイト、FITS＝アメリカの公式サイト（fitssock.com）。
// ・height は、かかとから足口までの高さ（cm）。公式ページにないものは null（表では「未確認」）。
// ・wool はウールの混率（%）。公式ページにないものは null（表では「未確認」）。
// ・weight は公式ページに書かれている重さ（g）。書いていないものは null。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
//   FITSは日本の公式ページを確認できなかったため price は null（表では「未確認」）。数字はアメリカの公式サイトの値です。
//   FITSの weight（115g）だけは、運営者の手持ちの1足（両足・使用済み）を2026年12月21日に量った実測値です。
// ・level は当サイトでまとめた目安：camp＝雪遊び・冬キャンプ　low＝雪の低山ハイク　alpine＝冬山登山（冬用の登山靴）
// ・スマートウールは日本の取扱店の商品ページを確認日に開けず、モンベルは公式サイトが12月8日から使えないため、今回は入れていません。
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
//   12月18日時点、7モデルとインナーソックスが楽天で取り扱いがあることを楽天の検索で確認しています。
const CHECKED = "2026年12月18日";

const SOCKS = [
  {
    id: "rogeregger-trekking-extra-thick",
    brand: "ロジャーエーガー",
    name: "トレッキングソックス メリノウール極厚 クルー RE2SKU570032",
    search: "ロジャーエーガー RE2SKU570032",
    level: "camp",
    use: "雪遊び・冬キャンプ・冬の低山",
    thickness: "極厚",
    height: null,
    heightNote: "クルー丈",
    wool: null,
    woolNote: "メリノウール混（混率は公式ページに記載なし）",
    weight: null,
    sizes: "S（22〜24cm）／M（24〜26cm）／L（26〜28cm）",
    price: 2530,
    priceType: "official",
    priceDate: "2026-12-18",
    priceSrc: "https://rogeregger.com/collection/re2sku570032/",
    point: "メーカーが「極厚モデル」としている、メリノウール混のクルー丈ソックスです。価格を確認できたモデルの中でいちばん手ごろで、雪遊びや冬キャンプ用に気軽に選べます。",
    tags: ["いちばん手ごろ", "極厚"],
    pros: ["2,530円と、価格を確認できたモデルの中でいちばん手ごろ", "メーカーの説明は「優れたクッション性と保温性」", "S・M・Lの3サイズ"],
    cons: ["ウールの混率・重さ・丈の長さは公式ページに書かれていない（未確認）", "冬山専用とはされていない。本格的な冬山なら、冬期登山向けとされるモデルも検討を", "楽天では送料がかかるお店もある"],
    forWho: "雪遊びや冬キャンプ用に、あたたかい靴下を手ごろに用意したい人。家族の分もそろえたい人。",
    src: [
      { label: "ロジャーエーガー公式（RE2SKU570032）", url: "https://rogeregger.com/collection/re2sku570032/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：2,552円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f4140.01bd2bc6.5b5f4141.774641cc/?me_id=1277268&item_id=31344903&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Flbreath%2Fcabinet%2F1%2F5700201_00%2F8035972_main_l.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f4140.01bd2bc6.5b5f4141.774641cc/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flbreath%2F108035972011%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "rogeregger-trekking-thick",
    brand: "ロジャーエーガー",
    name: "トレッキングソックス メリノウール厚手 クルー RE2SKU570033",
    search: "ロジャーエーガー RE2SKU570033",
    level: "camp",
    use: "雪遊び・冬キャンプ・秋冬のハイキング",
    thickness: "厚手",
    height: null,
    heightNote: "クルー丈",
    wool: null,
    woolNote: "メリノウール混（混率は公式ページに記載なし）",
    weight: null,
    sizes: "S（22〜24cm）／M（24〜26cm）／L（26〜28cm）",
    price: 2750,
    priceType: "official",
    priceDate: "2026-12-18",
    priceSrc: "https://rogeregger.com/collection/re2sku570033/",
    point: "上の極厚モデルより少しうすい「厚手モデル」です。冬キャンプや雪遊びのほか、秋〜冬のハイキングにも使いやすい厚さです。",
    tags: ["手ごろ", "厚手"],
    pros: ["3千円以下で買える", "極厚ほどかさばらないので、ふだんの靴やスノーブーツにも合わせやすい", "色が3色（BLU・CHC・L.GRY）"],
    cons: ["ウールの混率・重さ・丈の長さは公式ページに書かれていない（未確認）", "極厚モデルより少しうすいので、とても寒い所では物足りないことも", "極厚モデルより220円高い（公式価格）"],
    forWho: "冬キャンプや雪遊びで、厚すぎない靴下がほしい人。秋冬のハイキングにも使いたい人。",
    src: [
      { label: "ロジャーエーガー公式（RE2SKU570033）", url: "https://rogeregger.com/collection/re2sku570033/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：2,200円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f4140.01bd2bc6.5b5f4141.774641cc/?me_id=1277268&item_id=31368112&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Flbreath%2Fcabinet%2F1%2F5700201_00%2F8035976_main_l.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f4140.01bd2bc6.5b5f4141.774641cc/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flbreath%2F108035976011%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "darntough-1405",
    brand: "ダーンタフ",
    name: "#1405 ハイカー ブーツソック ミッドウェイト フルクッション",
    search: "ダーンタフ 1405 ハイカー ブーツソック",
    level: "low",
    use: "冬の低山・雪遊び",
    thickness: "中厚手（ミッドウェイト）",
    height: 28,
    heightNote: "メンズ平均",
    wool: 66,
    woolNote: "ウール66%・ナイロン32%・ポリウレタン2%",
    weight: null,
    sizes: "メンズ S（22.5〜24.5cm）／M（24.5〜27.0cm）／L（27.0〜29.0cm）",
    price: 4730,
    priceType: "official",
    priceDate: "2026-12-18",
    priceSrc: "https://darntough.jp/product/mens/detail/19441405/",
    point: "長い距離を歩くハイカーに知られる、ダーンタフの定番ソックスです。厚さは中くらい（ミッドウェイト）で足の裏全体にクッションがあり、冬の低山から春〜秋の登山まで使えます。",
    tags: ["生涯保証", "中厚手"],
    pros: ["ダーンタフは「生涯保証」つき（保証の条件は公式ページで確認を）", "足全体にクッションがあり、長く歩いても疲れにくい", "冬だけでなく、春〜秋の登山にも使いやすい厚さ"],
    cons: ["中厚手なので、冬山の寒さには厚手のモデルのほうが安心", "重さは公式ページに記載なし（未確認）", "4,730円と、手ごろなモデルより高め"],
    forWho: "冬の低山や雪遊びと、ほかの季節の登山を1足で済ませたい人。丈夫で長く使える靴下がほしい人。",
    src: [
      { label: "ダーンタフ日本公式（#1405）", url: "https://darntough.jp/product/mens/detail/19441405/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：4,730円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b1431a1.453ae383.5b1431a2.09668b72/?me_id=1262611&item_id=10001689&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fgreenzone%2Fcabinet%2Fit10101215%2F101012151002.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b1431a1.453ae383.5b1431a2.09668b72/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fgreenzone%2F101012151002%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "darntough-1953",
    brand: "ダーンタフ",
    name: "#1953 マウンテニアリング マイクロクルー ヘビーウェイト フルクッション",
    search: "ダーンタフ 1953 マウンテニアリング マイクロクルー",
    level: "low",
    use: "雪の低山ハイク",
    thickness: "厚手（ヘビーウェイト）",
    height: 22,
    heightNote: "メンズ平均",
    wool: 73,
    woolNote: "ウール73%・ナイロン25%・ポリウレタン2%",
    weight: null,
    sizes: "メンズ S（22.5〜24.5cm）／M（24.5〜27.0cm）／L（27.0〜29.0cm）",
    price: 5390,
    priceType: "official",
    priceDate: "2026-12-18",
    priceSrc: "https://darntough.jp/product/mens/detail/19441953/",
    point: "ダーンタフの「マウンテニアリング（登山）」シリーズの厚手ソックスです。丈は約22cmと短めなので、くるぶしより少し上までの登山靴に合わせやすいです。",
    tags: ["厚手", "短め丈"],
    pros: ["ウール73%の厚手で、足全体にクッション", "ダーンタフの生涯保証つき", "短めの丈で、ふだんの登山靴にも合わせやすい"],
    cons: ["丈が約22cmと短く、背の高い冬用の登山靴だと足口が靴の中におさまり、すれることがある", "重さは公式ページに記載なし（未確認）", "5,390円と高め"],
    forWho: "雪の低山を、ふだんの登山靴とチェーンスパイクで歩く人。厚手でも短い丈がいい人。",
    src: [
      { label: "ダーンタフ日本公式（#1953）", url: "https://darntough.jp/product/mens/detail/19441953/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：5,390円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f41d8.bdcd44a3.5b5f41d9.6e98fff3/?me_id=1217063&item_id=10025275&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fmavazi%2Fcabinet%2Facce02%2Fdarntough%2Fdarntough004-1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f41d8.bdcd44a3.5b5f41d9.6e98fff3/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmavazi%2Fdarntough004%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "finetrack-merinospin-exp",
    brand: "ファイントラック",
    name: "メリノスピンソックスEXP FSU0511",
    search: "ファイントラック メリノスピンソックスEXP FSU0511",
    level: "alpine",
    use: "冬山登山（冬期登山）",
    thickness: "極厚手",
    height: null,
    heightNote: "冬用の登山靴に合う長さ（メーカーの説明）",
    wool: 59,
    woolNote: "ウール59%・ナイロン35%・ポリエステル5%・ポリウレタン1%",
    weight: 120,
    weightNote: "片足か1足かの記載なし",
    sizes: "XS（22〜23cm）／S（23.5〜24.5cm）／M（25〜26cm）／L（26.5〜28cm）",
    price: 4158,
    priceType: "official",
    priceDate: "2026-12-18",
    priceSrc: "https://www.finetrack.com/c/accessory/acce-socks/acce-socks-merino/FSU0511",
    point: "日本のメーカー・ファイントラックの、いちばん保温性が高い「極厚手」のソックスです（日本製）。メーカーは冬期登山向けとしていて、冬用の登山靴にも合う長さです。",
    tags: ["冬期登山向け", "日本製"],
    pros: ["メーカーが「保温性が最も高い極厚手」としている", "足の裏はすべてパイル（タオルのような編み方）で、クッションがある", "XSからLまで4サイズ。足の小さい人も選びやすい"],
    cons: ["ウールは59%で、ダーンタフ（66〜73%）より少なめ", "丈の長さ（cm）は公式ページに書かれていない（未確認）", "極厚手なので、ふだんの靴だとキツくなることがある"],
    forWho: "冬用の登山靴で冬山に行く人。足の小さい人や、日本のメーカーのものを選びたい人。",
    src: [
      { label: "ファイントラック公式ストア（FSU0511）", url: "https://www.finetrack.com/c/accessory/acce-socks/acce-socks-merino/FSU0511" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：4,158円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131cb1.9d84deb8.5a131cb2.8f608943/?me_id=1205477&item_id=10047499&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyoshikip2%2Fcabinet%2Fsukeneko5%2Ffsu0511.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131cb1.9d84deb8.5a131cb2.8f608943/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyoshikip2%2Ffsu0511%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "fits-heavy-expedition-boot",
    brand: "フィッツ（FITS）",
    name: "ヘビーエクスペディション ブーツ F1008",
    search: "FITS ヘビーエクスペディションブーツ F1008",
    level: "alpine",
    use: "冬山登山・とても寒い所",
    thickness: "極厚",
    height: null,
    heightNote: "ふくらはぎの中ほどまで（メーカーの説明）",
    wool: 82,
    woolNote: "メリノウール82%・ナイロン13%・ポリエステル3%・ライクラ2%（アメリカ公式サイトの表記）",
    weight: 115,
    weightNote: "当サイトの実測・1足（両足）・使用済み。メーカー公式の重さは未確認",
    sizes: "S／M／L／XL／XXL（アメリカのサイズ。日本のサイズ表は未確認）",
    price: null,
    priceNote: "日本の公式価格を確認できず",
    point: "アメリカのソックスメーカー・フィッツの、メーカーでいちばん厚いモデルです。内側は細いメリノウール、外側は丈夫な編み方の2層になっていて、とても寒い所向けとされています（アメリカ公式サイトより）。運営者の手持ちの1足をキッチンスケールで量ると、両足で115gでした（使用済み・タグなし）。",
    tags: ["メーカー最厚", "ウール多め"],
    pros: ["メーカーが「いちばん厚い靴下」としている", "ウール82%と、7モデルの中でウールの割合がいちばん多い（アメリカ公式の表記）", "足全体にクッションがあり、つま先はゆったり、かかとは深めの作り"],
    cons: ["日本の公式ページで、価格・サイズ表・混率を確認できていない（未確認）", "日本で売られているものは、混率の表記がアメリカ公式とちがう場合がある。買う前に商品ページで確認を", "丈の長さ（cm）とメーカー公式の重さは記載なし（未確認）。115gは当サイトの実測です"],
    forWho: "冬用の登山靴で冬山に行く人。ウールの多い、いちばん厚い靴下がほしい人。",
    src: [
      { label: "FITS公式サイト（アメリカ・Rugged Max Cushion Boot Sock／旧名 Heavy Expedition Boot）", url: "https://fitssock.com/products/heavy-expedition-boot" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：3,564円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a131cb1.9d84deb8.5a131cb2.8f608943/?me_id=1205477&item_id=10048231&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyoshikip2%2Fcabinet%2Fsukeneko7%2Ff1008_01.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131cb1.9d84deb8.5a131cb2.8f608943/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyoshikip2%2Ff1008%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "darntough-1955",
    brand: "ダーンタフ",
    name: "#1955 マウンテニアリング オーバーカフ ヘビーウェイト フルクッション",
    search: "ダーンタフ 1955 マウンテニアリング オーバーカフ",
    level: "alpine",
    use: "冬山登山・寒い所のハイキング",
    thickness: "厚手（ヘビーウェイト）",
    height: 43,
    heightNote: "平均・ふくらはぎまで",
    wool: 73,
    woolNote: "ウール73%・ナイロン25%・ポリウレタン2%",
    weight: null,
    sizes: "メンズ S（22.5〜24.5cm）／M（24.5〜27.0cm）／L（27.0〜29.0cm）",
    price: 5720,
    priceType: "official",
    priceDate: "2026-12-18",
    priceSrc: "https://darntough.jp/product/mens/detail/19441955/",
    point: "ふくらはぎまでおおう、約43cmの長い丈の厚手ソックスです。代理店は、寒い所でのハイキングや登山向けとしています。背の高い冬用の登山靴でも、足口が靴の上に出ます。",
    tags: ["ロング丈", "生涯保証"],
    pros: ["丈が約43cmと長く、すねまであたたかい", "ウール73%の厚手で、足全体にクッション", "アキレス腱の所にもクッションがあり、冬靴ですれにくい", "ダーンタフの生涯保証つき"],
    cons: ["5,720円と、価格を確認できたモデルの中でいちばん高い", "重さは公式ページに記載なし（未確認）", "丈が長いので、ふだんの靴や暖かい日にはあつく感じることも"],
    forWho: "冬用の登山靴で冬山に行く人。すねまで暖かくしたい人や、長く使える丈夫な1足がほしい人。",
    src: [
      { label: "ダーンタフ日本公式（#1955）", url: "https://darntough.jp/product/mens/detail/19441955/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：5,720円（税込、送料無料）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f41d8.bdcd44a3.5b5f41d9.6e98fff3/?me_id=1217063&item_id=10025276&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fmavazi%2Fcabinet%2Facce02%2Fdarntough%2Fdarntough005-1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f41d8.bdcd44a3.5b5f41d9.6e98fff3/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmavazi%2Fdarntough005%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  }
];

// 重ね履き用のインナーソックス（比較表には入れず、選び方の中で紹介）
const INNER = {
  id: "finetrack-drylayer-inner",
  brand: "ファイントラック",
  name: "ドライレイヤーインナーソックスレギュラー FSU0221",
  search: "ファイントラック ドライレイヤーインナーソックスレギュラー FSU0221",
  weight: 27,
  material: "ナイロン100%（日本製）",
  price: 2882,
  priceType: "official",
  priceDate: "2026-12-18",
  priceSrc: "https://www.finetrack.com/c/snow/snow-ln-socks/FSU0221",
  src: [
    { label: "ファイントラック公式ストア（FSU0221）", url: "https://www.finetrack.com/c/snow/snow-ln-socks/FSU0221" }
  ],
  // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：2,882円（税込、送料別）（2026/12/23時点）
  image: "https://hbb.afl.rakuten.co.jp/hgb/5a131cb1.9d84deb8.5a131cb2.8f608943/?me_id=1205477&item_id=10047493&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fyoshikip2%2Fcabinet%2Fsukeneko5%2Ffsu0221.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
  links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a131cb1.9d84deb8.5a131cb2.8f608943/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyoshikip2%2Ffsu0221%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
};
