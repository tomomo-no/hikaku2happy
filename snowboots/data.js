// スノーブーツ（雪遊び・帰省・冬キャンプ）のデータ
// ・数字はメーカー・日本の正規代理店の公式ページ（公式オンラインストア）の値です。出典は src に。確認日は 2026年12月21日。
//   コロンビア＝コロンビアスポーツウェアジャパン公式、モンベル＝モンベル公式オンラインショップ、メレル＝メレル日本公式サイト。
// ・weight は公式ページに書かれている重さ（g）。weightNote に「何cmのサイズか」「片足か」を書いています。
//   コロンビアは「目安」としてサイズごとの重さだけがあり、片足か1足（両足）かの記載がありません。メレルは重さの記載がありません（null＝「未確認」）。
// ・height（ブーツの高さ・筒丈）は、どの公式ページにも数字がないため、表では「形」（ショート・ミッド・ブーツ丈など）だけをのせています。
// ・価格は税込。priceType（価格の種類）と priceDate（確認日）、priceSrc（出典）をつける。くわしくは /price.js
// ・level は当サイトでまとめた目安：town＝雪の日の街歩き・帰省・旅行　play＝雪遊び・冬キャンプ　deep＝深い雪・スノーシュー
// ・楽天：12月21日に楽天の検索で、コロンビア3モデル・メレルは出品があることを確認。
//   モンベルの3モデルは新品の出品が見つからなかったため noRakuten: true とし、公式サイトのボタンを出しています。
// ・ソレル（カリブーなど）は日本の公式サイトを開けず、ザ・ノース・フェイス（ゴールドウイン）も公式ページを開けなかったため、今回は入れていません。
//   コロンビアの「イエローテイル アイスマジック ウォータープルーフ（YU1393）」も公式ページを開けなかったため、同じシリーズのパフィー（YU6305）を入れています。
// ・links.rakuten に楽天の商品ページURLを入れると、アフィリエイトリンクに自動変換されます（空なら楽天の検索ページ）。
const CHECKED = "2026年12月21日";

const COLUMBIA = "コロンビア公式オンラインストア";
const MONTBELL = "モンベル公式オンラインショップ";

const BOOTS = [
  {
    id: "columbia-yellowtail-boot-wp-oh",
    brand: "コロンビア",
    name: "イエローテイル ブーツ ウォータープルーフ オムニヒート YU2586",
    search: "コロンビア イエローテイル ブーツ YU2586",
    level: "town",
    use: "雪の日の街歩き・帰省・冬の旅行",
    shape: "ブーツ丈",
    waterproof: "防水（ウォータープルーフファブリック）",
    insulation: "オムニヒート リフレクティブ（熱を反射する銀色の裏地）",
    sole: "すべりにくさに配慮したアウトソール（素材名の記載なし）",
    weight: 425,
    weightNote: "27.0cm（24.0cmは340g）。片足か1足かの記載なし",
    sizes: "23〜29cm（ユニセックス）",
    price: 15950,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://www.columbiasports.co.jp/shop/g/gYU2586256----5000/",
    point: "コロンビアの定番スノーブーツ「イエローテイル」の、ブーツ丈のモデルです。防水の生地と、体の熱を反射する銀色の裏地（オムニヒート）で、雪の日の外出や帰省に使いやすい1足です。",
    tags: ["いちばん手ごろ"],
    pros: ["15,950円と、7モデルの中でいちばん手ごろ", "27.0cmで425g（公式の目安）と、同じコロンビアのサップランドフォー（516g）より約90g軽い", "ひもはバンジーコード（引くだけで締まるひも）で、手袋のままでも扱いやすいとメーカーは説明"],
    cons: ["中わた（保温材）の量やブーツの高さは公式ページに書かれていない（未確認）", "ソールは「防滑性に配慮」とあるだけで、「アイスマジック」やヴィブラムの冬用ソールのように、氷向けとはうたっていない", "深い雪やスノーシューでの長歩き向けとはされていない"],
    forWho: "年末年始の帰省や雪国への旅行で、雪の日に歩ける防水ブーツを手ごろに用意したい人。",
    src: [
      { label: "コロンビア公式（YU2586）", url: "https://www.columbiasports.co.jp/shop/g/gYU2586256----5000/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：15,950円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a38310e.b540bd8a.5a38310f.5e58f415/?me_id=1264309&item_id=10655834&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fhimaraya%2Fcabinet%2F0000001360b%2F0000001360331_r1_01.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a38310e.b540bd8a.5a38310f.5e58f415/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhimaraya%2F0000001360331%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "columbia-yellowtail-icemagic-puffy-wp",
    brand: "コロンビア",
    name: "イエローテイル アイスマジック パフィー ウォータープルーフ YU6305",
    search: "コロンビア イエローテイル アイスマジック パフィー YU6305",
    level: "town",
    use: "凍った道の街歩き・冬の旅行",
    shape: "ブーツ丈（ふっくらした形）",
    waterproof: "防水（防水フィルム入りの生地）",
    insulation: "オムニヒート インフィニティ（熱を反射する金色の裏地）",
    sole: "オムニグリップ アイス（氷・雪・凍った道向けのソール）",
    weight: 415,
    weightNote: "27.0cm。片足か1足かの記載なし",
    sizes: "23〜29cm（ユニセックス）",
    price: 19800,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://www.columbiasports.co.jp/shop/g/gYU6305202----5000/",
    point: "イエローテイルの中でも、氷や凍った道でのすべりにくさをうたうソール「オムニグリップ アイス」をつけたモデルです。ふっくらした形で、裏地は体の熱を反射する「オムニヒート インフィニティ」です。",
    tags: ["凍った道向けソール"],
    pros: ["ソールが氷・雪・凍った道向け（メーカーの説明）", "27.0cmで約415g（公式の目安）と、27.0cmの重さが分かるコロンビア3モデルの中でいちばん軽い", "裏地は、金色の点で体の熱を反射する「オムニヒート インフィニティ」"],
    cons: ["公式ページで「限定」商品とされている。色やサイズが売り切れることも", "中わたの量・ブーツの高さは公式ページに書かれていない（未確認）", "ふっくらした形なので、好みが分かれる。足首まわりが太く見える"],
    forWho: "雪国の凍った歩道や駅前など、すべりやすい道をよく歩く人。軽いブーツがいい人。",
    src: [
      { label: "コロンビア公式（YU6305）", url: "https://www.columbiasports.co.jp/shop/g/gYU6305202----5000/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：19,800円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af8b2.ede0c28d.5a1af8b3.64eab90b/?me_id=1207922&item_id=10534856&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Falpen%2Fcabinet%2Fimg%2F1079%2F4075915736_6.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af8b2.ede0c28d.5a1af8b3.64eab90b/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Falpen%2F4075915736%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "montbell-cortina-boots",
    brand: "モンベル",
    name: "コルチナブーツ Men's #1129734",
    search: "モンベル コルチナブーツ 1129734",
    level: "town",
    use: "冬の旅行・ふだん使い",
    shape: "ショート",
    waterproof: "防水透湿（ブーティ構造）",
    insulation: "エクセロフト（ポリエステルの中わた）＋フリースの裏地",
    sole: "アイスグリッパー（モンベルの冬用ソール）",
    weight: 420,
    weightNote: "26.0cm・片足",
    sizes: "24.0／25.0／26.0／27.0／28.0／29.0cm（1cm刻み）",
    price: 19800,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1129734",
    point: "モンベルが「冬の旅行や日常使い」向けとしている、軽いショートブーツです。防水透湿の素材を袋の形にして足を包む「ブーティ構造」で、雪や水が入りにくくなっています。",
    tags: ["ショート", "防水透湿"],
    pros: ["防水透湿（水は通さず、汗の湿気は外に逃がす）の素材で、中がむれにくい", "ソールはモンベルの冬用「アイスグリッパー」", "幅の広い「コルチナブーツ ワイド」（26.0cm・片足445g）もある"],
    cons: ["ショート丈なので、深い雪では上から雪が入ることがある", "サイズは1cm刻みの6サイズだけ（ワイドは0.5cm刻み）", "楽天では新品の出品が見つからなかった（12月21日）。買うならモンベルの店か公式オンラインショップ"],
    forWho: "冬の旅行やふだんの通勤・通学で、軽くて脱ぎはきしやすい防水ブーツがほしい人。",
    src: [
      { label: "モンベル公式（#1129734）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1129734" },
      { label: "モンベル公式（ワイド #1129834）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1129834" }
    ],
    noRakuten: true,
    official: "https://webshop.montbell.jp/goods/disp.php?product_id=1129734",
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "montbell-neige-walker",
    brand: "モンベル",
    name: "ネージュウォーカー Men's #1129695",
    search: "モンベル ネージュウォーカー 1129695",
    level: "play",
    use: "雪遊び・スノーシュー・積雪期のふだん使い",
    shape: "ブーツ丈",
    waterproof: "防水透湿（ブーティ構造）",
    insulation: "シンサレート（うすくても暖かい中わた）",
    sole: "アイスグリッパー（モンベルの冬用ソール）",
    weight: 428,
    weightNote: "25.5cm・片足（Women's は24.0cm・片足386g）",
    sizes: "Men's 24.0〜29.0cm／Women's 22.0〜26.0cm（どちらも0.5cm刻み）",
    price: 21560,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1129695",
    priceNote: "メンズの価格。レディースは21,230円",
    point: "モンベルが「雪遊び、スノーシュー、積雪期の普段使い」向けとしているブーツです。防水透湿のブーティ構造と、中わたのシンサレートで、雪の中で遊ぶ・歩くことを考えたつくりです。",
    tags: ["雪遊び向け", "スノーシューにも"],
    pros: ["メーカーが用途に「雪遊び」「スノーシュー」をあげている", "防水透湿で、雪の中で動いて汗をかいても、むれにくい", "Women's（22.0cm〜）もあり、家族でそろえやすい"],
    cons: ["21,560円と、手ごろなモデルより約5,600円高い", "ブーツの高さは公式ページに書かれていない（未確認）", "楽天では新品の出品が見つからなかった（12月21日）。買うならモンベルの店か公式オンラインショップ"],
    forWho: "子どもとの雪遊びや、スノーシューで雪原を歩くなど、雪の中で長く動く人。",
    src: [
      { label: "モンベル公式（Men's #1129695）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1129695" },
      { label: "モンベル公式（Women's #1129696）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1129696" }
    ],
    noRakuten: true,
    official: "https://webshop.montbell.jp/goods/disp.php?product_id=1129695",
    links: { amazon: "", rakuten: "" }
  },
  {
    id: "columbia-sapland-4-wp-ohi",
    brand: "コロンビア",
    name: "サップランドフォー ウォータープルーフ オムニヒート インフィニティ YU9626",
    search: "コロンビア サップランドフォー YU9626",
    level: "play",
    use: "雪の日の外出・冬の旅行・凍った道",
    shape: "ブーツ丈",
    waterproof: "防水（防水アッパー＋ウォータープルーフファブリック）",
    insulation: "オムニヒート インフィニティ（熱を反射する金色の裏地）",
    sole: "ヴィブラム アークティックグリップ オルテライン（ヴィブラムの冬用ソール）",
    weight: 516,
    weightNote: "27.0cm（24.0cmは430g）。片足か1足かの記載なし",
    sizes: "22.5〜29cm（0.5cm刻み）",
    price: 26400,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://www.columbiasports.co.jp/shop/g/gYU9626286--4-5000/",
    point: "コロンビアの「サップランド」シリーズの防水・保温ブーツです。ソールは、ヴィブラムの冬用ソール「アークティックグリップ」を使っています。",
    tags: ["ヴィブラム アークティックグリップ"],
    pros: ["ソールにヴィブラムの冬用「アークティックグリップ」", "裏地は、金色の点で体の熱を反射する「オムニヒート インフィニティ」", "22.5cmからあり、小さめの足にも合わせやすい"],
    cons: ["26,400円と高め", "27.0cmで516g（公式の目安）と、イエローテイルより約100g重い", "中わたの量・ブーツの高さは公式ページに書かれていない（未確認）"],
    forWho: "雪国の旅行や、凍った駐車場・キャンプ場の通路など、すべりやすい所を歩くことが多い人。",
    src: [
      { label: "コロンビア公式（YU9626）", url: "https://www.columbiasports.co.jp/shop/g/gYU9626286--4-5000/" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：26,400円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a38310e.b540bd8a.5a38310f.5e58f415/?me_id=1264309&item_id=10627340&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fhimaraya%2Fcabinet%2F0000001293d%2F0000001293669_r1_01.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a38310e.b540bd8a.5a38310f.5e58f415/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhimaraya%2F0000001293669%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "merrell-moab3-synthetic-ice-mid-wp",
    brand: "メレル",
    name: "モアブ 3 シンセティック アイス ミッド ウォータープルーフ（ワイドワイズ）",
    search: "メレル モアブ3 シンセティック アイス ミッド ウォータープルーフ",
    level: "play",
    use: "冬キャンプ・雪の公園・冬のハイキング",
    shape: "ミッドカット（くるぶしの上まで）",
    waterproof: "防水透湿（メレル独自の防水メンブレン）",
    insulation: "未確認（公式ページに保温材の記載なし）",
    sole: "ヴィブラム アークティックグリップ オールテレイン＋ヴィブラム XS トレック エボ",
    weight: null,
    weightNote: "公式ページに記載なし",
    sizes: "22.0〜29.0cm・30.0cm（ユニセックス・ワイドワイズ）",
    price: 28600,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://merrell.jp/products/mens_moab-3-synthetic-ice-mid-waterproof",
    point: "歩きやすさで知られる登山靴「モアブ」の冬用モデルです。ふつうのモアブより幅の広い形で、厚手の靴下をはいても合わせやすいとメーカーは説明しています。ソールは冬の道向けのヴィブラム アークティックグリップです。",
    tags: ["歩きやすい", "ワイド"],
    pros: ["登山靴のつくりなので、長く歩いても疲れにくい形", "ソールにヴィブラムの冬用「アークティックグリップ オールテレイン」", "ワイドワイズで、厚手の冬用ソックスとも合わせやすい"],
    cons: ["28,600円と、7モデルの中でいちばん高い", "重さと保温材は公式ページに書かれていない（未確認）。とても寒い所でどのくらい暖かいかは分からない", "ミッドカットなので、深い雪では上から雪が入りやすい。ゲイターと合わせると安心"],
    forWho: "冬キャンプや雪の公園、雪の少ない低山など、雪の上を「長く歩く」ことが多い人。",
    src: [
      { label: "メレル日本公式（MOAB 3 SYNTHETIC ICE MID WATERPROOF）", url: "https://merrell.jp/products/mens_moab-3-synthetic-ice-mid-waterproof" }
    ],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：28,600円（税込、送料別）（2026/12/23時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5b5f408d.194b8d08.5b5f408e.0fb0131b/?me_id=1432366&item_id=10000336&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fmerrell%2Fcabinet%2Funisex%2Fmb3_sy_icemwpww_26fw%2F00005433_t.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5b5f408d.194b8d08.5b5f408e.0fb0131b/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmerrell%2Fmb3_sytc_ice_m_wp_ww_26fw%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D" }
  },
  {
    id: "montbell-neige-walker-with-gaiter",
    brand: "モンベル",
    name: "ネージュウォーカー ウィズ ゲーター Men's #1129825",
    search: "モンベル ネージュウォーカー ウィズ ゲーター 1129825",
    level: "deep",
    use: "深い雪・雪遊び・スノーシュー",
    shape: "ブーツ丈＋ゲイター（すねまで）",
    waterproof: "防水透湿（ブーティ構造）",
    insulation: "シンサレート（うすくても暖かい中わた）",
    sole: "アイスグリッパー（モンベルの冬用ソール。張り替え不可）",
    weight: 544,
    weightNote: "26.0cm・片足",
    sizes: "24.0〜29.0cm（0.5cm刻み）",
    price: 24000,
    priceType: "official",
    priceDate: "2026-12-21",
    priceSrc: "https://webshop.montbell.jp/goods/disp.php?product_id=1129825",
    point: "ネージュウォーカーに、雪が入るのを防ぐゲイター（スパッツ）をはじめからつけたモデルです。すねまで雪に埋まるような所でも、ブーツの口から雪が入りにくくなります。",
    tags: ["ゲイターつき", "深い雪向け"],
    pros: ["ゲイターつきで、深い雪でもブーツの中に雪が入りにくい", "用途に「雪遊び」「スノーシュー」をあげている", "ゲイターを別に買わなくてよい"],
    cons: ["26.0cm・片足544gと、ゲイターのぶん重い", "ソールは張り替えができない（公式ページより）", "楽天では新品の出品が見つからなかった（12月21日）。買うならモンベルの店か公式オンラインショップ"],
    forWho: "雪の多い地域での雪遊びや、スノーシューで新雪を歩く人。ゲイターを別につけるのが面倒な人。",
    src: [
      { label: "モンベル公式（#1129825）", url: "https://webshop.montbell.jp/goods/disp.php?product_id=1129825" }
    ],
    noRakuten: true,
    official: "https://webshop.montbell.jp/goods/disp.php?product_id=1129825",
    links: { amazon: "", rakuten: "" }
  }
];
