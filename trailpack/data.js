// トレイルランニング用ザック（ランニングベスト）のデータ
// ・容量・重さはメーカー公表値。サイズ違いがあるものはMサイズ（またはユニセックス）の値です。
// ・weight は本体の重さ（g）。ソフトフラスクなどの付属品込みの重さは weightNote に書いています。
// ・pockets は「メーカーの説明に載っているポケットを当サイトで数えた目安」です。
//   メーカーが合計数を公表しているもの（サロモン ADVスキン、パーゴワークス）は公表値です。
// ・open は本体（メイン収納）の開け方。
// ・価格は2026年11月時点の国内の参考価格（税込・目安）。
// ・アフィリエイトリンクを取得したら、links の "" の中にURLを貼ってください。
//   空のままなら、楽天は検索ページへのリンクが自動で表示されます。Amazonは空ならボタンを出しません。
// ・noRakuten: true の商品は楽天ボタンを出さず、official のURLで「公式サイト」ボタンを出します。
const PACKS = [
  // ===== モンベル (mont-bell) =====
  {
    id: "montbell-crossrunner7",
    brand: "モンベル",
    name: "クロスランナーパック 7",
    search: "モンベル クロスランナーパック 7",
    liters: 7,
    weight: 276,
    style: "ザック型",
    pockets: 8,
    pocketPlaces: "肩×2（中に小ポケット各1）・サイド×2・フロント・内側メッシュ",
    open: "ファスナー",
    flask: "別売",
    water: "対応（別売トレールウォーターパック）",
    pole: "ポールループ＋先端ポケット",
    price: 12100,
    point: "1万円台前半で買える軽いモデル。肩ポケットに600mLのボトルやスマホが入り、ポールも付けられます。",
    tags: ["コスパ", "ポール対応"],
    noRakuten: true, // 楽天で新品の取扱いなし（2026年11月確認）
    official: "https://webshop.montbell.jp/goods/disp.php?product_id=1133459",
    links: { amazon: "", rakuten: "", a8: "" }
  },
  {
    id: "montbell-crossrunner15",
    brand: "モンベル",
    name: "クロスランナーパック 15",
    search: "モンベル クロスランナーパック 15",
    liters: 15,
    weight: 291,
    style: "ザック型",
    pockets: 8,
    pocketPlaces: "肩×2（中に小ポケット各1）・サイド×2・フロント・内側メッシュ",
    open: "ファスナー",
    flask: "別売",
    water: "対応（別売トレールウォーターパック）",
    pole: "ポールループ＋先端ポケット",
    price: 13700,
    point: "15Lで300gを切る軽さ。雨具や防寒着を入れても余裕があり、ファストハイクや日帰り登山にも。",
    tags: ["軽量", "ポール対応"],
    official: "https://webshop.montbell.jp/goods/disp.php?product_id=1133461",
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：16,000円（税込、送料無料）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59f03fcd.83721d13.59f03fce.d6d661c4/?me_id=1310559&item_id=10047843&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fimport-ss-shop%2Fcabinet%2Fgoq034%2F1133461-1.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59f03fcd.83721d13.59f03fce.d6d661c4/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fimport-ss-shop%2F1133461%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  },
  {
    id: "montbell-crossrunner20",
    brand: "モンベル",
    name: "クロスランナーパック 20",
    search: "モンベル クロスランナーパック 20",
    liters: 20,
    weight: 307,
    style: "ザック型",
    pockets: 8,
    pocketPlaces: "肩×2（中に小ポケット各1）・サイド×2・フロント・内側メッシュ",
    open: "ファスナー",
    flask: "別売",
    water: "対応（別売トレールウォーターパック）",
    pole: "ポールループ＋先端ポケット",
    price: 15000,
    point: "20Lでも約300g。山小屋泊やロングレースの必携品が多いときに。",
    tags: ["大容量", "ポール対応"],
    noRakuten: true, // 楽天で新品の取扱いなし（中古のみ・2026年11月確認）
    official: "https://webshop.montbell.jp/goods/disp.php?product_id=1133463",
    links: { amazon: "", rakuten: "", a8: "" }
  },

  // ===== サロモン (Salomon) =====
  {
    id: "salomon-active-skin8",
    brand: "サロモン",
    name: "アクティブスキン 8 セット",
    search: "サロモン ACTIVE SKIN 8 SET",
    liters: 8,
    weight: 213,
    weightNote: "フラスク込み273g",
    style: "ベスト型",
    pockets: 7,
    pocketPlaces: "胸（フラスク用）×2・フロント×2・フロントジップ・背面メイン・内ポケット",
    open: "背面が大きく開く",
    flask: "500mL×2付き",
    water: "対応（1.5Lまで）",
    pole: "別売クイーバーで対応",
    price: 14300,
    point: "ソフトフラスク2本付きで1万円台。はじめてのベスト型にちょうどいい定番。",
    tags: ["はじめて向け", "フラスク付き"],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：14,300円（税込、送料別）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af8b2.ede0c28d.5a1af8b3.64eab90b/?me_id=1207922&item_id=10457846&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Falpen%2Fcabinet%2Fimg%2F713%2F3842390134_11.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af8b2.ede0c28d.5a1af8b3.64eab90b/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Falpen%2F3842390134%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  },
  {
    id: "salomon-adv-skin5",
    brand: "サロモン",
    name: "ADVスキン 5 セット",
    search: "サロモン ADV SKIN 5 SET",
    liters: 5,
    weight: 249,
    weightNote: "フラスク込み323g",
    style: "ベスト型",
    pockets: 12,
    pocketPlaces: "フロント×5（うちジップ1・フラスク2）・肩×2・上部・背面（左右から出せる）・メイン・ゴミ用・内側（水袋用）",
    open: "上部が開いたまま（ファスナーなし）",
    flask: "500mL×2付き",
    water: "対応（1.5Lまで）",
    pole: "ポール収納あり",
    price: 17600,
    point: "体にぴったり張りつくフィットで揺れにくい。ショート〜ミドルのレース向け。",
    tags: ["フィット感", "フラスク付き", "ポケット多い"],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：17,600円（税込、送料別）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af8b2.ede0c28d.5a1af8b3.64eab90b/?me_id=1207922&item_id=10532717&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Falpen%2Fcabinet%2Fimg%2F1068%2F3842390135_10.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af8b2.ede0c28d.5a1af8b3.64eab90b/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Falpen%2F3842390135%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  },
  {
    id: "salomon-adv-skin12",
    brand: "サロモン",
    name: "ADVスキン 12 セット",
    search: "サロモン ADV SKIN 12 SET",
    liters: 12,
    weight: 293,
    weightNote: "フラスク込み367g",
    style: "ベスト型",
    pockets: 13,
    pocketPlaces: "フロント×6（うちジップ2・フラスク2）・肩×2・上部・背面（左右から出せる）・メイン・ゴミ用・内側（水袋用）",
    open: "上部の大きなファスナー",
    flask: "500mL×2付き",
    water: "対応（1.5Lまで）",
    pole: "別売クイーバー対応＋背面ストラップ",
    price: 19800,
    point: "ロングレースの定番。必携品をすべて入れても、走りながら前から出し入れできます。",
    tags: ["定番", "フラスク付き", "ポケット多い"],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：19,800円（税込、送料別）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af8d7.5d91a60e.5a1af8d8.faa9fcb4/?me_id=1430434&item_id=10001934&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Faratal%2Fcabinet%2Fsal%2Fwrapping%2Fsal-lc2464-300.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af8d7.5d91a60e.5a1af8d8.faa9fcb4/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Faratal%2Fsal-lc2464-300%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  },

  // ===== ザ・ノース・フェイス (The North Face) =====
  {
    id: "tnf-tr6",
    brand: "ザ・ノース・フェイス",
    name: "TR 6",
    search: "ノースフェイス TR6 NM62513",
    liters: 7,
    weight: 295,
    sizeNote: "S 6L／M 7L／L 8L",
    style: "ベスト型",
    pockets: 13,
    pocketPlaces: "肩（ボトル用）×2・胸の上（ジップ）・前下×2（中に小ポケット各1）・脇×2・下部（上下左右から出せる）・内側×2・食料用",
    open: "背面のセンターダブルファスナー",
    flask: "別売",
    water: "対応（専用の水袋スペース）",
    pole: "—",
    price: 23100,
    point: "ポケットが細かく分かれていて、スマホ・行動食・手袋の置き場所が決めやすい。",
    tags: ["サイズ3展開", "ポケット多い"],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：20,700円（税込、送料無料）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af8d5.016e0678.5a1af8d6.defd4eb1/?me_id=1270435&item_id=10095881&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fstep-sports%2Fcabinet%2F03764401%2F11576606%2Fnm62513-k.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af8d5.016e0678.5a1af8d6.defd4eb1/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fstep-sports%2Fnm62513-k%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  },
  {
    id: "tnf-tr10",
    brand: "ザ・ノース・フェイス",
    name: "TR 10",
    search: "ノースフェイス TR10 NM62512",
    liters: 9,
    weight: 305,
    sizeNote: "S 8L／M 9L／L 10L",
    style: "ベスト型",
    pockets: 13,
    pocketPlaces: "肩（ボトル用）×2・胸の上（ジップ）・前下×2（中に小ポケット各1）・脇×2・下部（雨具用）・内側×2・食料用",
    open: "背面のセンターダブルファスナー",
    flask: "別売",
    water: "対応（専用の水袋スペース）",
    pole: "—",
    price: 24970,
    point: "TR 6の容量アップ版。雨具を下部ポケットに分けて入れられ、山での出し入れがラク。",
    tags: ["サイズ3展開", "ポケット多い"],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：21,900円（税込、送料無料）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/5a1af8d5.016e0678.5a1af8d6.defd4eb1/?me_id=1270435&item_id=10095887&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fstep-sports%2Fcabinet%2F03764401%2F11576606%2Fnm62512-k.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/5a1af8d5.016e0678.5a1af8d6.defd4eb1/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fstep-sports%2Fnm62512-k%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  },

  // ===== パーゴワークス (PaaGo WORKS) =====
  {
    id: "paagoworks-rush7r",
    brand: "パーゴワークス",
    name: "ラッシュ 7R",
    search: "パーゴワークス ラッシュ7R",
    liters: 6.5,
    weight: 290,
    litersNote: "ポケット込み",
    style: "ベスト型",
    pockets: 9,
    pocketPlaces: "胸（ボトル用）×2・前下（行動食）×2・脇（ジップ・フタ付き）×2・背面（水袋用）・内ポケット・底",
    open: "背面のセンターファスナー",
    flask: "別売",
    water: "対応（専用ポケット＋ホース穴）",
    pole: "専用ポールホルダー",
    price: 22000,
    point: "日本のランナーの声で作られたモデル。胸の右にホイッスル付きで、日本人の体に合わせやすい。",
    tags: ["日本メーカー", "ポール対応"],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：22,000円（税込、送料無料）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10086241&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem250%2Fitem_p22076_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fp22076%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  },
  {
    id: "paagoworks-rush11r",
    brand: "パーゴワークス",
    name: "ラッシュ 11R",
    search: "パーゴワークス ラッシュ11R",
    liters: 11.5,
    weight: 360,
    litersNote: "本体8.5L＋ポケット3L",
    style: "ベスト型",
    pockets: 12,
    pocketPlaces: "ハーネス（胸・前）に12：ボトル用×2・行動食・タブレット用・ヘッドランプ用（上部）・脇・ゴミ用×2・スマホ用（裏側）など。ほか底ポケット",
    open: "上から出し入れ（トップエントリー）",
    flask: "別売",
    water: "—",
    pole: "両脇にストックホルダー",
    price: 26400,
    point: "ハーネスだけで12ポケット。ヘッドランプ用の上部ポケットなど、山で使う道具の置き場が多い。",
    tags: ["日本メーカー", "ポケット多い", "ポール対応"],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：26,400円（税込、送料無料）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10086242&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fatsuma_review%2F13762960%2Fp22077_rv26fw.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fp22077%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  },

  // ===== ブラックダイヤモンド (Black Diamond) =====
  {
    id: "bd-distance8",
    brand: "ブラックダイヤモンド",
    name: "ディスタンス 8",
    search: "ブラックダイヤモンド ディスタンス8",
    liters: 8,
    weight: 340,
    style: "ベスト型",
    pockets: 8,
    pocketPlaces: "胸（フラスク用）×2・肩ジップ（ホイッスル付き）・肩ストレッチ×2・脇×2・内側ジップ",
    open: "ドローコード（ひも）＋上をベルトで留める",
    flask: "別売",
    water: "対応（水袋スリーブ）",
    pole: "Zポール専用スリーブ",
    price: 20900,
    point: "折りたたみポール（Zポール）を背負ったまま出し入れできる。ポールを使う山岳レースや縦走に。",
    tags: ["ポール対応", "山岳向け"],
    // 楽天の「商品リンク」から取り出したリンクと画像。リンク先ショップの価格：25,850円（税込、送料無料）（2026/11/29時点）
    image: "https://hbb.afl.rakuten.co.jp/hgb/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?me_id=1265611&item_id=10063893&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fcanpanera%2Fcabinet%2Fitem252%2Fitem_b17264_0.jpg%3F_ex%3D300x300&s=300x300&t=picttext",
    links: { amazon: "", rakuten: "https://hb.afl.rakuten.co.jp/ichiba/59648cf7.bd1a5aea.59648cf8.18c3ee2c/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcanpanera%2Fb17264%2F&link_type=picttext&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0dGV4dCIsInNpemUiOiIzMDB4MzAwIiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjEsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D", a8: "" }
  }
];
